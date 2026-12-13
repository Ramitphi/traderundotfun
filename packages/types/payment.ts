import z from "zod";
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
