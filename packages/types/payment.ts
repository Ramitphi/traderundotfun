import z from "zod";
import type { TRunPickInput } from "./runs";
import { teamPickSchema } from "./teams";

export const paymentQuoteSchema = z.object({
  teamName: z.string().trim().min(1).max(30),
  picks: z.array(teamPickSchema),
  userId: z.uuid(),
  walletAddress: z.string().min(1),
  quoteId: z.uuid(),
  lamports: z.int().positive(),
  treasuryAddress: z.string().min(1),
  issuedAt: z.int().positive(),
  expiresAt: z.int().positive(),
  format: z.enum(["MINI", "VOLLEY", "FULL"]),
});

export type TPaymentQuote = z.infer<typeof paymentQuoteSchema>;

export const creationQuoteRequestSchema = z.object({
  teamName: z.string().trim().min(1).max(30),
  picks: z.array(teamPickSchema).min(1).max(11),
  format: z.enum(["MINI", "VOLLEY", "FULL"]),
});

export type TCreationQuoteRequest = z.infer<typeof creationQuoteRequestSchema>;

export const runPickSchema = z.object({
  runTokenId: z.uuid(),
  role: z.enum(["NONE", "CAPTAIN", "SHORT"]),
});

export const runPaymentQuoteSchema = z
  .object({
    purpose: z.literal("RUN_ENTRY"),
    quoteId: z.uuid(),
    runId: z.uuid(),
    userId: z.uuid(),
    walletAddress: z.string().min(1),
    picks: z.array(runPickSchema).length(5),
    feeUsd: z.number().positive(),
    lamports: z.int().positive(),
    treasuryAddress: z.string().min(1),
    issuedAt: z.int().positive(),
    expiresAt: z.int().positive(),
  })
  .refine((quote) => quote.expiresAt > quote.issuedAt, {
    message: "Invalid quote expiry",
    path: ["expiresAt"],
  });

export interface TRunPaymentQuote {
  quoteId: string;
  runId: string;
  userId: string;
  walletAddress: string;
  picks: TRunPickInput[];
  feeUsd: number;
  lamports: number;
  treasuryAddress: string;
  issuedAt: number;
  expiresAt: number;
  purpose: "RUN_ENTRY";
}
