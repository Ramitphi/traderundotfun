import { describe, expect, test } from "bun:test";
import { BOARD_RULES } from "../constants/runs";
import {
  LOBBY_SLOT_MS,
  lobbyThemeAt,
  RUN_THEME_CONFIG,
  RUN_THEMES,
  THEME_LIMITS,
  upcomingLobbies,
} from "../constants/runThemes";
import type { IPoolCandidate } from "../types/runs";
import fixture from "./__fixtures__/solana-pools.json";
import { buildBoard } from "./board";

// Real CoinGecko on-chain responses for Solana, captured once.
const now = new Date(fixture.fetchedAt);

const candidates = fixture.candidates.map(
  (candidate) =>
    ({
      ...candidate,
      poolCreatedAt: new Date(candidate.poolCreatedAt),
    }) as IPoolCandidate,
);

const boardFor = (theme: (typeof RUN_THEMES)[number]) => {
  const { rules, accepts, mixSources, order } = RUN_THEME_CONFIG[theme];

  return buildBoard(candidates, {
    top100Ids: new Set(fixture.top100Ids),
    now,
    rules,
    accepts,
    mixSources,
    order,
  });
};

const ageDays = (token: IPoolCandidate) =>
  (now.getTime() - token.poolCreatedAt.getTime()) / 86_400_000;

describe("themed boards on real Solana pools", () => {
  test("Micro Caps only has tokens valued under $1M", () => {
    const board = boardFor("MICRO_CAPS");

    expect(board.length).toBeGreaterThan(0);

    for (const token of board) {
      expect(token.fdvUsd).toBeLessThan(THEME_LIMITS.microCapMaxFdvUsd);
    }
  });

  test("Micro Caps lets in thinner pools than Classic, but not below its own floor", () => {
    const liquidity = boardFor("MICRO_CAPS").map((token) => token.liquidityUsd);

    expect(Math.min(...liquidity)).toBeGreaterThanOrEqual(25_000);
  });

  test("Survivors only has tokens at least 90 days old", () => {
    const board = boardFor("SURVIVORS");

    expect(board.length).toBeGreaterThan(0);

    for (const token of board) {
      expect(ageDays(token)).toBeGreaterThanOrEqual(90);
    }
  });

  test("Hot Hands is the day's gainers, best first", () => {
    const moves = boardFor("HOT_HANDS").map((token) => token.change24hPct);

    expect(moves.length).toBeGreaterThan(0);
    expect(Math.min(...moves)).toBeGreaterThan(0);
    expect(moves).toEqual([...moves].sort((a, b) => b - a));
  });

  test("Comeback is the day's losers, worst first", () => {
    const moves = boardFor("COMEBACK").map((token) => token.change24hPct);

    expect(moves.length).toBeGreaterThan(0);
    expect(Math.max(...moves)).toBeLessThan(0);
    expect(moves).toEqual([...moves].sort((a, b) => a - b));
  });

  test("Pump Grads only has pump.fun graduates", () => {
    for (const token of boardFor("PUMP_GRADS")) {
      expect(token.dex).toBe("pumpswap");
    }
  });

  test("Fresh Launches only has tokens under 72 hours old, marked new", () => {
    for (const token of boardFor("FRESH")) {
      expect(ageDays(token)).toBeLessThanOrEqual(3);
      expect(token.source).toBe("NEW");
    }
  });

  test("every themed board still passes the safety rules and prices heat", () => {
    for (const theme of RUN_THEMES) {
      const board = boardFor(theme);
      const symbols = board.map(({ symbol }) => symbol);

      expect(board.length).toBeLessThanOrEqual(BOARD_RULES.size);
      expect(symbols).not.toContain("SOL");
      expect(symbols).not.toContain("UGR");

      for (const token of board) {
        expect(token.heat).toBeGreaterThanOrEqual(BOARD_RULES.heatMin);
        expect(token.heat).toBeLessThanOrEqual(BOARD_RULES.heatMax);
      }
    }
  });
});

describe("heat on themed boards", () => {
  test("every board is equally tight: calm squads fit, wild ones do not", () => {
    const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

    for (const theme of RUN_THEMES) {
      const heats = boardFor(theme)
        .map(({ heat }) => heat)
        .sort((a, b) => a - b);

      if (heats.length < BOARD_RULES.minSize) continue;

      expect(sum(heats.slice(0, 5))).toBeLessThanOrEqual(60);
      expect(sum(heats.slice(-5))).toBeGreaterThan(100);
    }
  });
});

describe("lobby theme rotation", () => {
  const bell = Date.UTC(2026, 11, 14, 12, 0);

  test("each slot gets the next theme and the cycle repeats", () => {
    const themes = Array.from({ length: RUN_THEMES.length * 2 }, (_, index) =>
      lobbyThemeAt(bell + index * LOBBY_SLOT_MS),
    );

    expect(new Set(themes.slice(0, RUN_THEMES.length)).size).toBe(RUN_THEMES.length);
    expect(themes.slice(RUN_THEMES.length)).toEqual(themes.slice(0, RUN_THEMES.length));
  });

  test("a theme lands at a different time the next day", () => {
    expect(lobbyThemeAt(bell)).not.toBe(lobbyThemeAt(bell + 24 * 3_600_000));
  });

  test("upcoming lobbies start at the next bell", () => {
    const upcoming = upcomingLobbies(bell + 60_000, 3);

    expect(upcoming.map(({ bellMs }) => bellMs)).toEqual([
      bell + LOBBY_SLOT_MS,
      bell + 2 * LOBBY_SLOT_MS,
      bell + 3 * LOBBY_SLOT_MS,
    ]);
    expect(upcoming[0]?.theme).toBe(lobbyThemeAt(bell + LOBBY_SLOT_MS));
  });
});
