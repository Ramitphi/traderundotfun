import { BOARD_RULES } from "../constants/runs";
import type {
  IBoardToken,
  IPoolCandidate,
  TRunTokenSource,
} from "../types/runs";

const QUOTE_SYMBOLS = new Set(["SOL", "USDC", "USDT"]);

/** CoinGecko ids of wrapped, bridged, staked and stable assets all carry one of these words. */
const PEGGED_ID = /wrapped|bridged|wormhole|staked|xstock|usd|stable/i;

/**
 * Anyone can launch a token with any name. Names carrying slurs or explicit
 * terms are kept off the board, whatever the token's numbers look like.
 */
const BLOCKED_NAME =
  /nigg|fagg|kike|chink|tranny|retard|hitler|nazi|rape|rapist|pedo|porn|\bcum\b|cunt|\bkkk\b/i;

const HOUR_MS = 3_600_000;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export interface IBoardContext {
  /** CoinGecko ids of the top 100 coins by market cap; the long tail starts after them. */
  top100Ids: ReadonlySet<string>;
  now: Date;
  /** Tokens must have at least this much pool history, e.g. for replaying a past hour. */
  minPoolAgeHours?: number;
}

const ageHours = (candidate: IPoolCandidate, now: Date) =>
  (now.getTime() - candidate.poolCreatedAt.getTime()) / HOUR_MS;

/** Why a pool cannot be on a board, or null when it can. */
export const rejectReason = (
  candidate: IPoolCandidate,
  { top100Ids, now, minPoolAgeHours = BOARD_RULES.minPoolAgeHours }: IBoardContext,
): string | null => {
  const R = BOARD_RULES;

  if (!QUOTE_SYMBOLS.has(candidate.quoteSymbol.toUpperCase())) return "quote";
  if (!(candidate.priceUsd > 0)) return "price";

  if (BLOCKED_NAME.test(`${candidate.symbol} ${candidate.name}`)) return "name";

  if (candidate.coinGeckoId) {
    if (top100Ids.has(candidate.coinGeckoId)) return "top100";
    if (PEGGED_ID.test(candidate.coinGeckoId)) return "pegged";
  }

  if (candidate.liquidityUsd < R.minLiquidityUsd) return "liquidity";
  if (candidate.volume24hUsd < R.minVolume24hUsd) return "volume";

  if (candidate.fdvUsd === null || candidate.fdvUsd > R.maxFdvUsd) return "fdv";
  if (candidate.fdvUsd / candidate.liquidityUsd > R.maxFdvToLiquidity) {
    return "valuation";
  }

  if (candidate.uniqueTraders1h < R.minUniqueTraders1h) return "traders";
  if (candidate.tx1h / candidate.uniqueTraders1h > R.maxTxPerTrader1h) {
    return "botted";
  }

  const move = Math.max(
    Math.abs(candidate.change6hPct),
    Math.abs(candidate.change24hPct),
  );
  if (move < R.minMovePct) return "flat";

  if (ageHours(candidate, now) < minPoolAgeHours) return "age";

  return null;
};

/**
 * How risky a token is, from 0 to 1, before it is scaled against the rest of
 * the board: recent volatility, thin liquidity and a young pool all add heat.
 */
export const rawHeat = (candidate: IPoolCandidate, now: Date) => {
  const volatility = clamp01(
    Math.max(
      Math.abs(candidate.change1hPct) * 2,
      Math.abs(candidate.change6hPct),
      Math.abs(candidate.change24hPct) / 2,
    ) / 60,
  );

  const thinness = clamp01(
    1 -
      Math.log10(candidate.liquidityUsd / BOARD_RULES.minLiquidityUsd) /
        Math.log10(100),
  );

  const age = ageHours(candidate, now);
  const youth = age <= 24 ? 1 : age <= 72 ? 0.7 : age <= 24 * 30 ? 0.35 : 0.1;

  return 0.55 * volatility + 0.25 * thinness + 0.2 * youth;
};

/** Spreads heat across the board from heatMin (calmest token) to heatMax (wildest). */
export const assignHeat = (
  candidates: readonly IPoolCandidate[],
  now: Date,
): IBoardToken[] => {
  const raws = candidates.map((candidate) => rawHeat(candidate, now));
  const min = Math.min(...raws);
  const span = Math.max(...raws) - min;
  const { heatMin, heatMax } = BOARD_RULES;

  return candidates.map((candidate, index) => ({
    ...candidate,
    heat:
      span === 0
        ? Math.round((heatMin + heatMax) / 2)
        : Math.round(
            heatMin + ((heatMax - heatMin) * ((raws[index] ?? min) - min)) / span,
          ),
  }));
};

/**
 * Turns raw pools into a board: drops anything unsafe or dull, keeps one pool
 * per token, removes look-alike tokens, mixes trending, new and moving tokens,
 * and prices each one in heat.
 *
 * Candidates are expected in ranked order within each source.
 */
export const buildBoard = (
  candidates: readonly IPoolCandidate[],
  context: IBoardContext,
): IBoardToken[] => {
  // Several different tokens under one symbol means impersonation. Keep the
  // one CoinGecko lists, if exactly one is listed; otherwise keep none. This
  // runs over every candidate, so a look-alike is caught even when its
  // siblings would have been filtered out for other reasons.
  const tokensBySymbol = new Map<string, Map<string, string | null>>();

  for (const candidate of candidates) {
    const symbol = candidate.symbol.trim().toUpperCase();
    const tokens = tokensBySymbol.get(symbol) ?? new Map<string, string | null>();

    tokens.set(candidate.tokenAddress, candidate.coinGeckoId);
    tokensBySymbol.set(symbol, tokens);
  }

  const isImpersonated = (candidate: IPoolCandidate) => {
    const tokens = tokensBySymbol.get(candidate.symbol.trim().toUpperCase());

    if (!tokens || tokens.size === 1) return false;

    const listed = [...tokens.values()].filter((id) => id !== null);

    return !(listed.length === 1 && candidate.coinGeckoId !== null);
  };

  // One pool per token: the deepest one, because that is where the price is hardest to move.
  const byToken = new Map<string, IPoolCandidate>();

  for (const candidate of candidates) {
    if (isImpersonated(candidate)) continue;
    if (rejectReason(candidate, context) !== null) continue;

    const kept = byToken.get(candidate.tokenAddress);

    if (!kept || candidate.liquidityUsd > kept.liquidityUsd) {
      byToken.set(candidate.tokenAddress, {
        ...candidate,
        source: kept?.source ?? candidate.source,
      });
    }
  }

  const unique = [...byToken.values()];

  // A token under 72 hours old is "new" wherever it was found.
  const pools: Record<TRunTokenSource, IPoolCandidate[]> = {
    TRENDING: [],
    NEW: [],
    MOVER: [],
  };

  for (const candidate of unique) {
    const source: TRunTokenSource =
      ageHours(candidate, context.now) <= BOARD_RULES.newTokenMaxAgeHours
        ? "NEW"
        : candidate.source === "NEW"
          ? "TRENDING"
          : candidate.source;

    pools[source].push({ ...candidate, source });
  }

  const board: IPoolCandidate[] = [];
  const leftovers: IPoolCandidate[] = [];

  for (const source of ["TRENDING", "NEW", "MOVER"] as const) {
    board.push(...pools[source].slice(0, BOARD_RULES.mix[source]));
    leftovers.push(...pools[source].slice(BOARD_RULES.mix[source]));
  }

  leftovers.sort((a, b) => b.volume24hUsd - a.volume24hUsd);
  board.push(...leftovers.slice(0, BOARD_RULES.size - board.length));

  return assignHeat(board, context.now);
};
