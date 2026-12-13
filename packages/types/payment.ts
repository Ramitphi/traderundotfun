import z from "zod";

export const paymentQuoteSchema = z.object({
  teamName: z.string().trim().min(1).max(30),
  tokenIds: z.array(z.string().trim().min(1)),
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
