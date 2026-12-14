import { BOARD_RULES } from "../constants/runs";
import type { IBoardRuleOverrides } from "../constants/runThemes";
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
  /nigg|fagg|kike|chink|tranny|retard|hitler|nazi|rape|rapist|pedo|porn|\bcum\b|cunt|\bkkk\b|titt|\btits\b|boob|\bdicks?\b|\bcocks?\b|pussy|fuck|shit|bitch|penis|vagina|testic|whore|slut|\bsexy?\b/i;

const HOUR_MS = 3_600_000;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export interface IBoardContext {
  /** CoinGecko ids of the top 100 coins by market cap; the long tail starts after them. */
  top100Ids: ReadonlySet<string>;
  /**
   * Ticker symbols of those top 100 coins, upper case. A long-tail token that
   * borrows one (a "BTC" that is not Bitcoin) would mislead a newcomer.
   */
  majorSymbols?: ReadonlySet<string>;
  now: Date;
  /** Tokens must have at least this much pool history, e.g. for replaying a past hour. */
  minPoolAgeHours?: number;
  /** A theme's changes to the standard rules. */
  rules?: IBoardRuleOverrides;
  /** A theme's own rule for which tokens belong on its board. */
  accepts?: (candidate: IPoolCandidate, now: Date) => boolean;
  /** Mix trending, new and moving tokens (the default), or take the best matches in order. */
  mixSources?: boolean;
  /** A theme's own ranking of its matches, best first. Without it, matches keep the order they arrived in. */
  order?: (a: IPoolCandidate, b: IPoolCandidate) => number;
}

const ageHours = (candidate: IPoolCandidate, now: Date) =>
  (now.getTime() - candidate.poolCreatedAt.getTime()) / HOUR_MS;

/** Why a pool cannot be on a board, or null when it can. */
export const rejectReason = (
  candidate: IPoolCandidate,
  { top100Ids, majorSymbols, now, minPoolAgeHours, rules = {} }: IBoardContext,
): string | null => {
  const R = { ...BOARD_RULES, ...rules };

  // A replay needs more history than a theme asks for; the stricter one wins.
  const minAgeHours = Math.max(R.minPoolAgeHours, minPoolAgeHours ?? 0);

  if (!QUOTE_SYMBOLS.has(candidate.quoteSymbol.toUpperCase())) return "quote";
  if (!(candidate.priceUsd > 0)) return "price";

  if (BLOCKED_NAME.test(`${candidate.symbol} ${candidate.name}`)) return "name";

  // Checked before the top-100 rule, so the reason says what is wrong with it.
  const borrowsMajorSymbol =
    majorSymbols?.has(candidate.symbol.trim().toUpperCase()) &&
    !(candidate.coinGeckoId && top100Ids.has(candidate.coinGeckoId));

  if (borrowsMajorSymbol) return "lookalike";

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

  if (ageHours(candidate, now) < minAgeHours) return "age";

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

/**
 * Prices every token in heat by its risk rank on this board: the calmest costs
 * heatMin, the wildest heatMax, the rest are spread evenly between. Ranking
 * (instead of scaling by how extreme a token is) keeps the budget equally
 * tight on every board, even one where a single token is an outlier.
 */
export const assignHeat = (
  candidates: readonly IPoolCandidate[],
  now: Date,
): IBoardToken[] => {
  const raws = candidates.map((candidate) => rawHeat(candidate, now));
  const sorted = [...raws].sort((a, b) => a - b);
  const { heatMin, heatMax } = BOARD_RULES;

  /** Position from 0 (calmest) to 1 (wildest); equal tokens share a position. */
  const position = (raw: number) => {
    if (sorted.length < 2) return 0.5;

    const first = sorted.indexOf(raw);
    const last = sorted.lastIndexOf(raw);

    return (first + last) / 2 / (sorted.length - 1);
  };

  return candidates.map((candidate, index) => ({
    ...candidate,
    heat: Math.round(
      heatMin + (heatMax - heatMin) * position(raws[index] ?? 0),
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
    if (context.accepts && !context.accepts(candidate, context.now)) continue;

    const kept = byToken.get(candidate.tokenAddress);

    if (!kept || candidate.liquidityUsd > kept.liquidityUsd) {
      byToken.set(candidate.tokenAddress, {
        ...candidate,
        source: kept?.source ?? candidate.source,
      });
    }
  }

  // A token under 72 hours old is "new" wherever it was found.
  const unique = [...byToken.values()].map((candidate): IPoolCandidate => {
    const source: TRunTokenSource =
      ageHours(candidate, context.now) <= BOARD_RULES.newTokenMaxAgeHours
        ? "NEW"
        : candidate.source === "NEW"
          ? "TRENDING"
          : candidate.source;

    return { ...candidate, source };
  });

  const pools: Record<TRunTokenSource, IPoolCandidate[]> = {
    TRENDING: [],
    NEW: [],
    MOVER: [],
  };

  for (const candidate of unique) pools[candidate.source].push(candidate);

  const board: IPoolCandidate[] = [];

  if (context.mixSources === false) {
    // A themed board takes its best matches.
    const ranked = context.order ? [...unique].sort(context.order) : unique;
    board.push(...ranked.slice(0, BOARD_RULES.size));
  } else {
    const leftovers: IPoolCandidate[] = [];

    for (const source of ["TRENDING", "NEW", "MOVER"] as const) {
      board.push(...pools[source].slice(0, BOARD_RULES.mix[source]));
      leftovers.push(...pools[source].slice(BOARD_RULES.mix[source]));
    }

    leftovers.sort((a, b) => b.volume24hUsd - a.volume24hUsd);
    board.push(...leftovers.slice(0, BOARD_RULES.size - board.length));
  }

  return assignHeat(board, context.now);
};
