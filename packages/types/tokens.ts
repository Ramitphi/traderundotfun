import z from "zod";

export const tokenSchema = z.object({
  id: z.string(),
  symbol: z.string(),
  name: z.string(),
  image: z.string(),
  current_price: z.number().nullable(),
  market_cap: z.number().nullable(),
  market_cap_rank: z.number().nullable(),
  fully_diluted_valuation: z.number().nullable(),
  total_volume: z.number().nullable(),
  high_24h: z.number().nullable(),
  low_24h: z.number().nullable(),
  price_change_24h: z.number().nullable(),
  price_change_percentage_24h: z.number().nullable(),
  market_cap_change_24h: z.number().nullable(),
  market_cap_change_percentage_24h: z.number().nullable(),
  circulating_supply: z.number().nullable(),
  total_supply: z.number().nullable(),
  max_supply: z.number().nullable(),
  ath: z.number().nullable(),
  ath_change_percentage: z.number().nullable(),
  ath_date: z.string().nullable(),
  atl: z.number().nullable(),
  atl_change_percentage: z.number().nullable(),
  atl_date: z.string().nullable(),
  roi: z
    .object({
      times: z.number(),
      currency: z.string(),
      percentage: z.number(),
    })
    .nullable(),
  last_updated: z.string(),
});

export const tokensSchema = z.array(tokenSchema);

export type TToken = z.infer<typeof tokenSchema>;

export type TTokens = z.infer<typeof tokensSchema>;

export const tokenPaginationSchema = z.object({
  cursor: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(250).default(20),
});

export type TTokenPagination = z.infer<typeof tokenPaginationSchema>;

export interface ICreateTokenMarketData {
  tokenId: string;
  currentPrice: number | null;
  ath: number | null;
  atl: number | null;
  totalVolume: number | null;
  high24h: number | null;
  low24h: number | null;
  marketCap: number | null;
  marketCapRank: number | null;
  totalSupply: number | null;
  maxSupply: number | null;
  capturedAt: Date;
}
