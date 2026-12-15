import z from "zod";

export const RUN_PICK_ROLES = ["NONE", "CAPTAIN", "SHORT"] as const;

export type TRunPickRole = (typeof RUN_PICK_ROLES)[number];

export type TRunTokenSource = "TRENDING" | "NEW" | "MOVER";

export type TRunStatus = "DRAFTING" | "LIVE" | "ENDED";

/** One pool as it comes back from the market data source, before any filtering. */
export interface IPoolCandidate {
  source: TRunTokenSource;
  tokenAddress: string;
  poolAddress: string;
  symbol: string;
  name: string;
  imageUrl: string | null;
  coinGeckoId: string | null;
  quoteSymbol: string;
  dex: string | null;
  priceUsd: number;
  liquidityUsd: number;
  fdvUsd: number | null;
  volume24hUsd: number;
  change1hPct: number;
  change6hPct: number;
  change24hPct: number;
  tx1h: number;
  uniqueTraders1h: number;
  poolCreatedAt: Date;
}

/** A token that made it onto a Run's board. */
export interface IBoardToken extends IPoolCandidate {
  heat: number;
}

export const runPickInputSchema = z.object({
  runTokenId: z.uuid(),
  role: z.enum(RUN_PICK_ROLES),
});

export type TRunPickInput = z.infer<typeof runPickInputSchema>;

export const joinRunInputSchema = z.object({
  runId: z.uuid(),
  picks: z.array(runPickInputSchema).min(1).max(10),
  /** The wallet's Solana transaction that sealed this squad, and the salt it hashed. */
  seal: z
    .object({
      salt: z.string().regex(/^[0-9a-f]{64}$/),
      signature: z.string().min(64).max(100),
    })
    .optional(),
});

/** Stakes a Duel can be created with, in devnet SOL. */
export const DUEL_STAKES_SOL = ["0", "0.05", "0.1"] as const;

export const createDuelInputSchema = z
  .object({ stakeSol: z.enum(DUEL_STAKES_SOL) })
  .optional();

export const runMoveInputSchema = z.object({
  runId: z.uuid(),
  pickId: z.uuid(),
});

export const runSwapInputSchema = runMoveInputSchema.extend({
  runTokenId: z.uuid(),
});

/** The time windows the leaderboard can show. */
export const LEADERBOARD_PERIODS = ["DAY", "WEEK", "ALL"] as const;
export type TLeaderboardPeriod = (typeof LEADERBOARD_PERIODS)[number];

export const leaderboardInputSchema = z.object({
  period: z.enum(LEADERBOARD_PERIODS),
});
