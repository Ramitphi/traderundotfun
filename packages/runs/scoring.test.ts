import { describe, expect, test } from "bun:test";
import { buildRunEvents } from "./events";
import {
  type ICandle,
  type IScoringPick,
  rankAt,
  scoreRun,
} from "./scoring";

const START = 1_800_000_000; // a minute boundary
const MIN = 60;

/**
 * Candles from a list of closing prices. The first price is the candle that
 * closes exactly at the bell, so prices[n] is the price at tick n.
 */
const candles = (prices: number[]): ICandle[] =>
  prices.map((c, index) => ({ t: START + (index - 1) * MIN, c }));

const pick = (
  tokenId: string,
  role: IScoringPick["role"] = "NONE",
  extra: Partial<IScoringPick> = {},
): IScoringPick => ({
  id: `${tokenId}-${role}`,
  tokenId,
  role,
  fromTick: null,
  toTick: null,
  ...extra,
});

const run = (
  tokens: Record<string, number[]>,
  picks: IScoringPick[],
  ticks: number,
  nowTick = ticks,
) =>
  scoreRun({
    startsAt: START,
    endsAt: START + ticks * MIN,
    now: START + nowTick * MIN,
    tickSeconds: MIN,
    tokens: Object.entries(tokens).map(([id, prices]) => ({
      id,
      candles: candles(prices),
    })),
    entries: [{ id: "me", picks }],
  });

describe("scoreRun", () => {
  test("scores a token against the board average", () => {
    // A is +5%, B is flat, C is -2%: board average +1%.
    const result = run({ A: [100, 105], B: [100, 100], C: [100, 98] }, [pick("A")], 1);

    expect(result.boardAvg).toEqual([0, 1]);
    expect(result.entries[0]?.total).toBe(40); // 10 x (5 - 1)
  });

  test("the worked example: Captain +80, Short -20", () => {
    // Board of four: +5, +3, -2, -2 averages +1.
    const result = run(
      { CAP: [100, 105], SHT: [100, 103], X: [100, 98], Y: [100, 98] },
      [pick("CAP", "CAPTAIN"), pick("SHT", "SHORT")],
      1,
    );

    const points = Object.fromEntries(
      result.entries[0]?.picks.map((p) => [p.tokenId, p.points]) ?? [],
    );

    expect(points).toEqual({ CAP: 80, SHT: -20 });
    expect(result.entries[0]?.total).toBe(60);
  });

  test("nobody is wiped out when the whole board dumps together", () => {
    const result = run({ A: [100, 80], B: [100, 80] }, [pick("A")], 1);

    expect(result.entries[0]?.total).toBe(0);
  });

  test("everything is zero at the bell", () => {
    const result = run({ A: [100, 150], B: [100, 100] }, [pick("A")], 5, 0);

    expect(result.tick).toBe(0);
    expect(result.entries[0]?.totals).toEqual([0]);
  });

  test("a candle still forming is not used", () => {
    const tokens = [
      { id: "A", candles: candles([100, 110, 130]) },
      { id: "B", candles: candles([100, 100, 100]) },
    ];

    const result = scoreRun({
      startsAt: START,
      endsAt: START + 5 * MIN,
      now: START + MIN + 59, // one second before tick 2 completes
      tickSeconds: MIN,
      tokens,
      entries: [{ id: "me", picks: [pick("A")] }],
    });

    expect(result.tick).toBe(1);
    expect(result.entries[0]?.total).toBe(50); // 10 x (10 - 5), the 130 close is ignored
  });

  test("a quiet minute carries the last price forward", () => {
    const result = scoreRun({
      startsAt: START,
      endsAt: START + 3 * MIN,
      now: START + 3 * MIN,
      tickSeconds: MIN,
      tokens: [
        // A trades before the bell and in the first minute only.
        { id: "A", candles: [{ t: START - MIN, c: 100 }, { t: START, c: 110 }] },
        { id: "B", candles: candles([100, 100, 100, 100]) },
      ],
      entries: [{ id: "me", picks: [pick("A")] }],
    });

    expect(result.tokens[0]?.pct).toEqual([0, 10, 10, 10]);
  });

  test("gains are capped at +100%", () => {
    const result = run({ A: [1, 9], B: [1, 1] }, [pick("A")], 1);

    expect(result.tokens[0]?.pct[1]).toBe(100);
  });

  test("Take Profit freezes a pick's points", () => {
    // A runs to +20% by tick 2, then crashes back.
    const tokens = { A: [100, 110, 120, 90], B: [100, 100, 100, 100] };

    const held = run(tokens, [pick("A")], 3);
    const frozen = run(tokens, [pick("A", "NONE", { toTick: 2 })], 3);

    expect(held.entries[0]?.totals).toEqual([0, 50, 100, -50]);
    expect(frozen.entries[0]?.totals).toEqual([0, 50, 100, 100]);
  });

  test("a swapped-in token only scores from the tick it arrived", () => {
    // C already ran +20% before the swap at tick 1, then adds another 10 points of board-beating.
    const result = run(
      { A: [100, 100, 100], B: [100, 100, 100], C: [100, 120, 132] },
      [pick("A", "NONE", { toTick: 1 }), pick("C", "NONE", { fromTick: 1 })],
      2,
    );

    const points = Object.fromEntries(
      result.entries[0]?.picks.map((p) => [p.tokenId, p.points]) ?? [],
    );

    // A: relative went 0 -> -6.67 while held. C: relative 13.33 -> 21.33 after arriving.
    expect(points.A).toBe(-66.7);
    expect(points.C).toBe(80);
  });

  test("a rugged token stops scoring and costs the holder 50", () => {
    const tokens = { RUG: [100, 40, 10], B: [100, 100, 100] };

    const long = run(tokens, [pick("RUG")], 2);
    const short = run(tokens, [pick("RUG", "SHORT")], 2);

    expect(long.tokens[0]?.ruggedAt).toBe(1);
    // Frozen at -60%: board average -30, so -300 for beating the board, -50 penalty.
    expect(long.entries[0]?.totals).toEqual([0, -350, -350]);
    expect(short.entries[0]?.totals).toEqual([0, 350, 350]);
  });

  test("taking profit before the rug avoids it", () => {
    const result = run(
      { RUG: [100, 110, 20], B: [100, 100, 100] },
      [pick("RUG", "NONE", { toTick: 1 })],
      2,
    );

    expect(result.entries[0]?.total).toBe(50);
  });

  test("a token with no price history scores nothing", () => {
    const result = scoreRun({
      startsAt: START,
      endsAt: START + MIN,
      now: START + MIN,
      tickSeconds: MIN,
      tokens: [{ id: "A", candles: [] }],
      entries: [{ id: "me", picks: [pick("A")] }],
    });

    expect(result.tokens[0]?.startPrice).toBeNull();
    expect(result.entries[0]?.total).toBe(0);
  });
});

describe("rankAt", () => {
  test("ranks by points and shares a rank on ties", () => {
    const timeline = scoreRun({
      startsAt: START,
      endsAt: START + MIN,
      now: START + MIN,
      tickSeconds: MIN,
      tokens: [
        { id: "A", candles: candles([100, 110]) },
        { id: "B", candles: candles([100, 100]) },
      ],
      entries: [
        { id: "low", picks: [pick("B")] },
        { id: "high", picks: [pick("A")] },
        { id: "also-high", picks: [pick("A")] },
      ],
    });

    const ranks = rankAt(timeline.entries, 1);

    expect(ranks.get("high")).toBe(1);
    expect(ranks.get("also-high")).toBe(1);
    expect(ranks.get("low")).toBe(3);
  });
});

describe("buildRunEvents", () => {
  const timeline = scoreRun({
    startsAt: START,
    endsAt: START + 3 * MIN,
    now: START + 3 * MIN,
    tickSeconds: MIN,
    tokens: [
      { id: "A", candles: candles([100, 108, 108, 108]) },
      { id: "B", candles: candles([100, 100, 100, 40]) },
      { id: "C", candles: candles([100, 100, 94, 94]) },
    ],
    entries: [
      { id: "ann", picks: [pick("A")] },
      { id: "bob", picks: [pick("B")] },
    ],
  });

  const events = buildRunEvents(timeline, [
    { entryId: "ann", tokenId: "A", tick: 2, type: "TAKE_PROFIT" },
    { entryId: "bob", tokenId: "B", tick: 9, type: "SWAP" },
  ]);

  test("calls out pumps, dumps and rugs", () => {
    expect(events).toContainEqual({ type: "PUMP", tick: 1, tokenId: "A", movePct: 8 });
    expect(events).toContainEqual({ type: "DUMP", tick: 2, tokenId: "C", movePct: -6 });
    expect(events).toContainEqual({ type: "RUGGED", tick: 3, tokenId: "B" });
  });

  test("calls out the first leader", () => {
    expect(events.find((event) => event.type === "LEAD")).toMatchObject({
      tick: 1,
      entryId: "ann",
    });
  });

  test("includes moves that have happened, newest first", () => {
    expect(events).toContainEqual({
      entryId: "ann",
      tokenId: "A",
      tick: 2,
      type: "TAKE_PROFIT",
    });
    expect(events.some((event) => event.type === "SWAP")).toBe(false);
    expect(events[0]?.tick).toBe(3);
  });
});
