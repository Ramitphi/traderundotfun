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
});

export const runMoveInputSchema = z.object({
  runId: z.uuid(),
  pickId: z.uuid(),
});

export const runSwapInputSchema = runMoveInputSchema.extend({
  runTokenId: z.uuid(),
});
