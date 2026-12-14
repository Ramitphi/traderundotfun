import { describe, expect, test } from "bun:test";
import { BOARD_RULES } from "../constants/runs";
import type { IPoolCandidate } from "../types/runs";
import fixture from "./__fixtures__/solana-pools.json";
import { assignHeat, buildBoard, rejectReason } from "./board";

// Real CoinGecko on-chain responses for Solana, captured once.
const now = new Date(fixture.fetchedAt);

const context = {
  top100Ids: new Set(fixture.top100Ids),
  majorSymbols: new Set(["BTC", "ETH", "SOL", "USDC"]),
  now,
};

const candidates = fixture.candidates.map(
  (candidate) =>
    ({
      ...candidate,
      poolCreatedAt: new Date(candidate.poolCreatedAt),
    }) as IPoolCandidate,
);

const base: IPoolCandidate = {
  source: "TRENDING",
  tokenAddress: "token-1",
  poolAddress: "pool-1",
  symbol: "GOOD",
  name: "Good Token",
  imageUrl: null,
  coinGeckoId: null,
  quoteSymbol: "SOL",
  dex: "raydium",
  priceUsd: 0.01,
  liquidityUsd: 200_000,
  fdvUsd: 2_000_000,
  volume24hUsd: 500_000,
  change1hPct: 2,
  change6hPct: 10,
  change24hPct: 20,
  tx1h: 300,
  uniqueTraders1h: 120,
  poolCreatedAt: new Date(now.getTime() - 200 * 3_600_000),
};

describe("rejectReason", () => {
  test("accepts a healthy long-tail token", () => {
    expect(rejectReason(base, context)).toBeNull();
  });

  test("ordinary words that contain a blocked fragment are not blocked", () => {
    for (const name of ["Peacock Finance", "Sextant", "Cocktail", "Buttcoin"]) {
      expect(rejectReason({ ...base, name }, context)).toBeNull();
    }
  });

  test.each([
    ["quote", { quoteSymbol: "ANT" }],
    ["top100", { coinGeckoId: fixture.top100Ids[0] ?? "bitcoin" }],
    ["pegged", { coinGeckoId: "wrapped-solana" }],
    ["liquidity", { liquidityUsd: 20_000 }],
    ["volume", { volume24hUsd: 5_000 }],
    ["fdv", { fdvUsd: 900_000_000 }],
    ["fdv", { fdvUsd: null }],
    ["valuation", { fdvUsd: 90_000_000 }],
    ["traders", { uniqueTraders1h: 10, tx1h: 20 }],
    ["botted", { uniqueTraders1h: 50, tx1h: 4_000 }],
    ["flat", { change6hPct: 0.2, change24hPct: 0.4 }],
    ["age", { poolCreatedAt: new Date(now.getTime() - 30 * 60_000) }],
    ["name", { name: "Totally Nazi Coin" }],
    ["name", { symbol: "BTC", name: "Big Titty Coin" }],
    ["lookalike", { symbol: "btc", name: "Bitcoin On Solana" }],
    ["lookalike", { symbol: "ETH", coinGeckoId: "some-other-coin" }],
  ] as const)("rejects for %s", (reason, overrides) => {
    expect(rejectReason({ ...base, ...overrides }, context)).toBe(reason);
  });
});

describe("buildBoard on real Solana pools", () => {
  const board = buildBoard(candidates, context);

  test("builds a playable board", () => {
    expect(board.length).toBeGreaterThanOrEqual(BOARD_RULES.minSize);
    expect(board.length).toBeLessThanOrEqual(BOARD_RULES.size);
  });

  test("has one pool per token and no repeated symbols", () => {
    const addresses = board.map(({ tokenAddress }) => tokenAddress);
    const symbols = board.map(({ symbol }) => symbol.toUpperCase());

    expect(new Set(addresses).size).toBe(board.length);
    expect(new Set(symbols).size).toBe(board.length);
  });

  test("keeps out majors, pegged assets and the botted cluster", () => {
    const symbols = board.map(({ symbol }) => symbol);

    for (const excluded of ["SOL", "JitoSOL", "WETH", "USD1", "RAY", "JUP"]) {
      expect(symbols).not.toContain(excluded);
    }

    // Different tokens sharing these symbols, with implausible valuations.
    for (const cluster of ["UGR", "NBR", "USFF", "GOTF", "UOF"]) {
      expect(symbols).not.toContain(cluster);
    }
  });

  test("keeps out tokens with offensive names", () => {
    for (const token of board) {
      expect(`${token.symbol} ${token.name}`).not.toMatch(/nigg|nazi|rape/i);
    }
  });

  test("every token clears the liquidity floor", () => {
    for (const token of board) {
      expect(token.liquidityUsd).toBeGreaterThanOrEqual(
        BOARD_RULES.minLiquidityUsd,
      );
    }
  });

  test("keeps the listed token when a look-alike shares its symbol", () => {
    const punch = board.filter(({ symbol }) => symbol === "Punch");

    expect(punch).toHaveLength(1);
    expect(punch[0]?.coinGeckoId).toBe("punch-2");
  });

  test("heat spans the full range and forces trade-offs", () => {
    const heats = board.map(({ heat }) => heat).sort((a, b) => a - b);

    expect(heats[0]).toBe(BOARD_RULES.heatMin);
    expect(heats.at(-1)).toBe(BOARD_RULES.heatMax);

    const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

    // The five calmest always fit; the five wildest never do.
    expect(sum(heats.slice(0, 5))).toBeLessThanOrEqual(100);
    expect(sum(heats.slice(-5))).toBeGreaterThan(100);
  });
});

describe("assignHeat", () => {
  test("a wilder, thinner, younger token costs more", () => {
    const [calm, wild] = assignHeat(
      [
        { ...base, change1hPct: 0.5, change6hPct: 2, change24hPct: 3, liquidityUsd: 3_000_000 },
        {
          ...base,
          tokenAddress: "token-2",
          change1hPct: 30,
          change6hPct: 80,
          change24hPct: 200,
          liquidityUsd: 55_000,
          poolCreatedAt: new Date(now.getTime() - 10 * 3_600_000),
        },
      ],
      now,
    );

    expect(calm?.heat).toBe(BOARD_RULES.heatMin);
    expect(wild?.heat).toBe(BOARD_RULES.heatMax);
  });

  test("identical tokens all get the middle cost", () => {
    const heats = assignHeat([base, { ...base, tokenAddress: "token-2" }], now).map(
      ({ heat }) => heat,
    );

    expect(heats).toEqual([23, 23]);
  });
});
