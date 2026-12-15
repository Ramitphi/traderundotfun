export const RUN_FORMATS = [
  "LOBBY",
  "SPRINT",
  "DUEL",
  "DAILY",
  "PRACTICE",
] as const;

export type TRunFormat = (typeof RUN_FORMATS)[number];

export interface IRunFormatConfig {
  value: TRunFormat;
  label: string;
  tagline: string;
  /** How long the Run is live. */
  durationMinutes: number;
  /** Scores update once per tick. */
  tickSeconds: number;
  maxPlayers: number;
  /** House bots top the room up to this many squads at the bell, so a Run always plays out. */
  minSquads: number;
  /**
   * Entry fee in US dollars, paid in devnet SOL when on-chain Runs are switched
   * on (converted once, when the Run is created). The Lobby uses its theme's fee.
   */
  entryFeeUsd: number;
}

export const RUN_FORMAT_CONFIG: Record<TRunFormat, IRunFormatConfig> = {
  LOBBY: {
    value: "LOBBY",
    entryFeeUsd: 5,
    label: "Lobby",
    tagline: "The main game. A new one starts every 30 minutes.",
    durationMinutes: 30,
    tickSeconds: 60,
    maxPlayers: 50,
    minSquads: 6,
  },
  SPRINT: {
    value: "SPRINT",
    entryFeeUsd: 0,
    label: "Sprint",
    tagline: "Can't wait for the bell? Starts in 2 minutes, lasts 10.",
    durationMinutes: 10,
    tickSeconds: 60,
    maxPlayers: 50,
    minSquads: 6,
  },
  DUEL: {
    value: "DUEL",
    entryFeeUsd: 5,
    label: "Duel",
    tagline: "1v1. Send the link to a friend.",
    durationMinutes: 15,
    tickSeconds: 60,
    maxPlayers: 2,
    minSquads: 2,
  },
  DAILY: {
    value: "DAILY",
    entryFeeUsd: 5,
    label: "Daily",
    tagline: "One board, 24 hours, everyone plays.",
    durationMinutes: 24 * 60,
    tickSeconds: 300,
    maxPlayers: 1000,
    minSquads: 6,
  },
  PRACTICE: {
    value: "PRACTICE",
    entryFeeUsd: 0,
    label: "Time Machine",
    tagline: "Replay a mystery hour from the past in 60 seconds.",
    durationMinutes: 60,
    tickSeconds: 60,
    maxPlayers: 1,
    minSquads: 10,
  },
};

export const RUN_RULES = {
  squadSize: 5,
  heatBudget: 100,
  /** Points per 1% a token beats the board average by. */
  pointsPerPct: 10,
  captainMultiplier: 2,
  /** A token that falls this far below its bell price is rugged and stops scoring. */
  rugDropPct: 50,
  /** Flat penalty for holding a rugged token long; the same amount is a bonus for shorting it. */
  rugPenalty: 50,
  /** A token's gain counts up to this much, so one freak candle cannot decide a Run. */
  maxTokenPct: 100,
} as const;

export const BOARD_RULES = {
  size: 25,
  /** Below this a themed or thin board is not worth playing. */
  minSize: 12,
  minLiquidityUsd: 50_000,
  minVolume24hUsd: 100_000,
  /** Long tail only: nothing valued above this. */
  maxFdvUsd: 100_000_000,
  /** A token valued at many times its pool's liquidity does not have a real price there. */
  maxFdvToLiquidity: 60,
  /** Real activity: enough distinct wallets in the last hour... */
  minUniqueTraders1h: 40,
  /** ...and not a handful of bots trading back and forth. */
  maxTxPerTrader1h: 10,
  /** Pegged assets (wrapped, staked, stable) never move, so they are left out. */
  minMovePct: 1.5,
  /** Tokens need price history before the bell. */
  minPoolAgeHours: 2,
  newTokenMaxAgeHours: 72,
  /** Target mix of the board by where a token was found. */
  mix: { TRENDING: 10, NEW: 8, MOVER: 7 },
  heatMin: 5,
  heatMax: 40,
} as const;

export const HEAT_BANDS = [
  { max: 15, value: "CALM", label: "Calm" },
  { max: 28, value: "HOT", label: "Hot" },
  { max: Number.POSITIVE_INFINITY, value: "WILD", label: "Wild" },
] as const;

export type THeatBand = (typeof HEAT_BANDS)[number]["value"];

export const heatBand = (heat: number) =>
  HEAT_BANDS.find((band) => heat <= band.max) ?? HEAT_BANDS[2];

/** Of a paid Run's pool, the winners' share and the house's, in percent. */
export const RUN_REWARD_CONFIG = {
  prizePoolPercentage: 80,
  platformFeePercentage: 20,
} as const;

/** A Sprint's bell rings this long after someone starts it, so others can join. */
export const SPRINT_DRAFT_MINUTES = 2;
