export interface IPaymentQuote {
  quoteId: string;
  userId: string;
  walletAddress: string;
  teamName: string;
  tokenIds: string[];
  lamports: number;
  treasuryAddress: string;
  issuedAt: number;
  expiresAt: number;
}
