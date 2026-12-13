import { RUN_RULES } from "../constants/runs";
import type { TRunPickRole } from "../types/runs";

/** One candle: start time in unix seconds and its closing price. */
export interface ICandle {
  t: number;
  c: number;
}

export interface IScoringToken {
  id: string;
  candles: readonly ICandle[];
}

export interface IScoringPick {
  id: string;
  tokenId: string;
  role: TRunPickRole;
  /** Tick this pick joined the squad at. Null means it was drafted before the bell. */
  fromTick: number | null;
  /** Tick this pick stopped scoring at (Take Profit, or swapped out). Null means still scoring. */
  toTick: number | null;
}

export interface IScoringEntry {
  id: string;
  picks: readonly IScoringPick[];
}

export interface IRunScoringInput {
  /** Bell time, unix seconds. */
  startsAt: number;
  endsAt: number;
  /** The moment to score the Run at, unix seconds. */
  now: number;
  tickSeconds: number;
  tokens: readonly IScoringToken[];
  entries: readonly IScoringEntry[];
}

export interface ITokenTimeline {
  id: string;
  /** Price at the bell, or null when the token has no price history. */
  startPrice: number | null;
  price: number | null;
  /** Percent change since the bell at each tick, index 0 being the bell. */
  pct: number[];
  /** Tick the token was rugged at, or null. */
  ruggedAt: number | null;
}

export interface IPickScore {
  id: string;
  tokenId: string;
  points: number;
}

export interface IEntryTimeline {
  id: string;
  /** Total points at each tick. */
  totals: number[];
  total: number;
  picks: IPickScore[];
}

export interface IRunTimeline {
  /** The latest tick that has a completed candle behind it. */
  tick: number;
  totalTicks: number;
  boardAvg: number[];
  tokens: ITokenTimeline[];
  entries: IEntryTimeline[];
}

const R = RUN_RULES;

const round1 = (value: number) => Math.round(value * 10) / 10 + 0;

/**
 * The price at each tick. The price at a moment is the close of the latest
 * candle that had fully finished by then, so a tick never uses a candle that
 * is still forming, and a quiet minute carries the last price forward.
 */
const pricesAtTicks = (
  candles: readonly ICandle[],
  startsAt: number,
  tickSeconds: number,
  ticks: number,
  candleSeconds: number,
): (number | null)[] => {
  const sorted = [...candles].sort((a, b) => a.t - b.t);
  const prices: (number | null)[] = [];

  let cursor = 0;
  let last: number | null = null;

  for (let tick = 0; tick <= ticks; tick++) {
    const moment = startsAt + tick * tickSeconds;

    while (cursor < sorted.length) {
      const candle = sorted[cursor];
      if (!candle || candle.t + candleSeconds > moment) break;
      if (candle.c > 0) last = candle.c;
      cursor++;
    }

    prices.push(last);
  }

  return prices;
};

const buildTokenTimeline = (
  token: IScoringToken,
  input: IRunScoringInput,
  ticks: number,
): ITokenTimeline => {
  const prices = pricesAtTicks(
    token.candles,
    input.startsAt,
    input.tickSeconds,
    ticks,
    input.tickSeconds,
  );

  // A token whose first trade came after the bell starts from that first price.
  const startPrice = prices.find((price) => price !== null) ?? null;

  const pct: number[] = [];
  let ruggedAt: number | null = null;

  for (let tick = 0; tick <= ticks; tick++) {
    const price = prices[tick] ?? startPrice;

    if (ruggedAt !== null) {
      // A rugged token stops moving for scoring purposes.
      pct.push(pct[ruggedAt] ?? 0);
      continue;
    }

    const change =
      startPrice === null || price === null
        ? 0
        : (price / startPrice - 1) * 100;

    if (change <= -R.rugDropPct) ruggedAt = tick;

    pct.push(Math.min(R.maxTokenPct, Math.max(-100, change)));
  }

  return {
    id: token.id,
    startPrice,
    price: prices[ticks] ?? startPrice,
    pct,
    ruggedAt,
  };
};

/**
 * Points one pick holds at a given tick. Exported so a client can replay a
 * finished Run tick by tick from the timeline it was sent.
 */
export const pickPointsAt = (
  pick: Pick<IScoringPick, "role" | "fromTick" | "toTick">,
  token: Pick<ITokenTimeline, "pct" | "ruggedAt"> | undefined,
  boardAvg: readonly number[],
  tick: number,
) => {
  if (!token) return 0;

  const from = pick.fromTick ?? 0;

  if (tick <= from) return 0;

  const heldUntil = Math.min(
    tick,
    pick.toTick ?? Number.POSITIVE_INFINITY,
    token.ruggedAt ?? Number.POSITIVE_INFINITY,
  );

  if (heldUntil <= from) return 0;

  const relativeAt = (at: number) => (token.pct[at] ?? 0) - (boardAvg[at] ?? 0);

  let points = R.pointsPerPct * (relativeAt(heldUntil) - relativeAt(from));

  if (pick.role === "CAPTAIN") points *= R.captainMultiplier;
  if (pick.role === "SHORT") points *= -1;

  const heldThroughRug =
    token.ruggedAt !== null &&
    token.ruggedAt <= tick &&
    token.ruggedAt > from &&
    (pick.toTick === null || pick.toTick >= token.ruggedAt);

  if (heldThroughRug) {
    points += pick.role === "SHORT" ? R.rugPenalty : -R.rugPenalty;
  }

  return points;
};

/**
 * Scores a whole Run from candles alone.
 *
 * Each token's score is how far it has beaten the board average since the
 * bell: 10 points per 1%. A Captain counts double, a Short counts in reverse.
 * A pick only scores while it is held, so Take Profit freezes it and a
 * swapped-in token starts from the tick it arrived.
 */
export const scoreRun = (input: IRunScoringInput): IRunTimeline => {
  const totalTicks = Math.max(
    0,
    Math.floor((input.endsAt - input.startsAt) / input.tickSeconds),
  );

  const tick = Math.min(
    totalTicks,
    Math.max(0, Math.floor((input.now - input.startsAt) / input.tickSeconds)),
  );

  const tokens = input.tokens.map((token) =>
    buildTokenTimeline(token, input, tick),
  );

  const boardAvg: number[] = [];

  for (let at = 0; at <= tick; at++) {
    const sum = tokens.reduce((total, token) => total + (token.pct[at] ?? 0), 0);
    boardAvg.push(tokens.length ? sum / tokens.length : 0);
  }

  const tokenById = new Map(tokens.map((token) => [token.id, token]));

  const entries = input.entries.map((entry): IEntryTimeline => {
    const totals: number[] = [];

    for (let at = 0; at <= tick; at++) {
      const sum = entry.picks.reduce(
        (total, pick) =>
          total + pickPointsAt(pick, tokenById.get(pick.tokenId), boardAvg, at),
        0,
      );
      totals.push(round1(sum));
    }

    return {
      id: entry.id,
      totals,
      total: totals[tick] ?? 0,
      picks: entry.picks.map((pick) => ({
        id: pick.id,
        tokenId: pick.tokenId,
        points: round1(
          pickPointsAt(pick, tokenById.get(pick.tokenId), boardAvg, tick),
        ),
      })),
    };
  });

  return {
    tick,
    totalTicks,
    boardAvg: boardAvg.map(round1),
    tokens: tokens.map((token) => ({ ...token, pct: token.pct.map(round1) })),
    entries,
  };
};

/** Ranks at one tick: highest total first, ties share a rank. */
export const rankAt = (
  entries: readonly IEntryTimeline[],
  tick: number,
): Map<string, number> => {
  const sorted = [...entries].sort(
    (a, b) => (b.totals[tick] ?? 0) - (a.totals[tick] ?? 0),
  );

  const ranks = new Map<string, number>();

  sorted.forEach((entry, index) => {
    const previous = sorted[index - 1];
    const tied =
      previous && (previous.totals[tick] ?? 0) === (entry.totals[tick] ?? 0);

    ranks.set(entry.id, tied ? (ranks.get(previous.id) ?? index + 1) : index + 1);
  });

  return ranks;
};
