import type { IPoolCandidate } from "../types/runs";

export const RUN_THEMES = [
  "CLASSIC",
  "MICRO_CAPS",
  "HOT_HANDS",
  "PUMP_GRADS",
  "COMEBACK",
  "SURVIVORS",
  "FRESH",
] as const;

export type TRunTheme = (typeof RUN_THEMES)[number];

/** Board rules a theme may loosen or tighten. Anything left out keeps the standard value. */
export interface IBoardRuleOverrides {
  minLiquidityUsd?: number;
  minVolume24hUsd?: number;
  maxFdvUsd?: number;
  minPoolAgeHours?: number;
}

export interface IRunThemeConfig {
  value: TRunTheme;
  label: string;
  /** Entry fee in US dollars for a Lobby with this board (see RUN_FORMAT_CONFIG). */
  entryFeeUsd: number;
  /** One line a player reads on the card to know what this board is. */
  tagline: string;
  /** Short facts shown as chips, e.g. the rule that defines the board. */
  facts: readonly string[];
  rules?: IBoardRuleOverrides;
  /** The rule that makes a token belong to this theme. */
  accepts?: (candidate: IPoolCandidate, now: Date) => boolean;
  /** Classic mixes trending, new and moving tokens. Themes take their best matches in order. */
  mixSources: boolean;
  /** How a theme ranks its matches, best first. */
  order?: (a: IPoolCandidate, b: IPoolCandidate) => number;
}

const HOUR_MS = 3_600_000;

const ageHours = (candidate: IPoolCandidate, now: Date) =>
  (now.getTime() - candidate.poolCreatedAt.getTime()) / HOUR_MS;

export const THEME_LIMITS = {
  microCapMaxFdvUsd: 1_000_000,
  survivorMinAgeDays: 90,
  freshMaxAgeHours: 72,
  pumpDex: "pumpswap",
} as const;

export const RUN_THEME_CONFIG: Record<TRunTheme, IRunThemeConfig> = {
  CLASSIC: {
    value: "CLASSIC",
    label: "Classic",
    entryFeeUsd: 5,
    tagline: "A mixed board: trending, new and moving tokens together.",
    facts: ["Mixed board"],
    mixSources: true,
  },
  MICRO_CAPS: {
    value: "MICRO_CAPS",
    label: "Micro Caps",
    entryFeeUsd: 5,
    tagline: "Only tiny tokens. Small money moves them a long way.",
    facts: ["Valued under $1M"],
    rules: { minLiquidityUsd: 25_000, minVolume24hUsd: 50_000 },
    accepts: ({ fdvUsd }) =>
      fdvUsd !== null && fdvUsd < THEME_LIMITS.microCapMaxFdvUsd,
    mixSources: false,
  },
  HOT_HANDS: {
    value: "HOT_HANDS",
    label: "Hot Hands",
    entryFeeUsd: 5,
    tagline: "The best performers of the last 24 hours. Do they keep running?",
    facts: ["Top 24h gainers"],
    accepts: ({ change24hPct }) => change24hPct > 0,
    order: (a, b) => b.change24hPct - a.change24hPct,
    mixSources: false,
  },
  PUMP_GRADS: {
    value: "PUMP_GRADS",
    label: "Pump Grads",
    entryFeeUsd: 5,
    tagline: "Tokens that graduated from pump.fun and kept trading.",
    facts: ["pump.fun graduates"],
    accepts: ({ dex }) => dex === THEME_LIMITS.pumpDex,
    mixSources: false,
  },
  COMEBACK: {
    value: "COMEBACK",
    label: "Comeback",
    entryFeeUsd: 5,
    tagline: "The worst performers of the last 24 hours. Pick who bounces.",
    facts: ["Top 24h losers"],
    accepts: ({ change24hPct }) => change24hPct < 0,
    order: (a, b) => a.change24hPct - b.change24hPct,
    mixSources: false,
  },
  SURVIVORS: {
    value: "SURVIVORS",
    label: "Survivors",
    entryFeeUsd: 5,
    tagline: "Tokens that are months old and still alive.",
    facts: [`${THEME_LIMITS.survivorMinAgeDays}+ days old`],
    accepts: (candidate, now) =>
      ageHours(candidate, now) >= THEME_LIMITS.survivorMinAgeDays * 24,
    mixSources: false,
  },
  FRESH: {
    value: "FRESH",
    label: "Fresh Launches",
    entryFeeUsd: 5,
    tagline: "Launched in the last three days. The wildest board.",
    facts: ["Under 72 hours old"],
    rules: { minLiquidityUsd: 25_000, minVolume24hUsd: 50_000 },
    accepts: (candidate, now) =>
      ageHours(candidate, now) <= THEME_LIMITS.freshMaxAgeHours,
    mixSources: false,
  },
};

/** Lobbies ring their bell on every half hour. */
export const LOBBY_SLOT_MS = 30 * 60_000;

/**
 * The theme of the Lobby whose bell rings at a given moment. Themes rotate one
 * per slot; with seven themes and 48 slots a day, each theme lands at a
 * different time every day.
 */
export const lobbyThemeAt = (bellMs: number): TRunTheme =>
  RUN_THEMES[Math.floor(bellMs / LOBBY_SLOT_MS) % RUN_THEMES.length] ??
  "CLASSIC";

/** The next Lobby bells after a moment, with the theme planned for each. */
export const upcomingLobbies = (nowMs: number, count: number) => {
  const next = Math.floor(nowMs / LOBBY_SLOT_MS) * LOBBY_SLOT_MS + LOBBY_SLOT_MS;

  return Array.from({ length: count }, (_, index) => {
    const bellMs = next + index * LOBBY_SLOT_MS;
    return { bellMs, theme: lobbyThemeAt(bellMs) };
  });
};
