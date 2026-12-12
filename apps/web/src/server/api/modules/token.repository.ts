import type {
  ICreateTokenMarketData,
  TTokenPagination,
  TTokens,
} from "@coinclash/packages";
import { tokensSchema } from "@coinclash/packages";
import { env } from "~/env";
import { db } from "~/server/db";

export interface IUpsertToken {
  coinGeckoId: string;
  name: string;
  symbol: string;
  image: string;
}

export const fetchSolanaTokens = async (
  inputData: TTokenPagination,
): Promise<TTokens> => {
  const { cursor, limit } = inputData;

  const params = new URLSearchParams({
    vs_currency: "usd",
    category: "solana-ecosystem",
    page: String(cursor),
    per_page: String(limit),
  });

  try {
    const resp = await fetch(
      `${env.COINGECKO_API_URL}/coins/markets?${params.toString()}`,
      {
        headers: {
          "x-cg-pro-api-key": env.COINGECKO_API_KEY,
        },
      },
    );

    if (!resp.ok) {
      throw new Error(
        `Error in coingecko api ${env.COINGECKO_API_URL}: ${resp.status} `,
      );
    }

    const data = await resp.json();

    const parsedData = tokensSchema.parse(data);

    return parsedData;
  } catch (error) {
    console.log("error", error);

    throw error;
  }
};

export const upsertToken = async (data: IUpsertToken) => {
  const { coinGeckoId, image, name, symbol } = data;

  const token = await db.token.upsert({
    where: { coinGeckoId },
    create: {
      coinGeckoId,
      image,
      name,
      symbol,
    },
    update: {
      name,
      image,
      symbol,
    },
  });

  return token;
};

export const createTokenMarketData = async (input: ICreateTokenMarketData) => {
  const {
    ath,
    atl,
    currentPrice,
    high24h,
    low24h,
    marketCap,
    marketCapRank,
    maxSupply,
    tokenId,
    capturedAt,
    totalSupply,
    totalVolume,
  } = input;

  try {
    const snapshot = await db.tokenMarketData.create({
      data: {
        ath,
        tokenId,
        atl,
        currentPrice,
        high24h,
        low24h,
        marketCap,
        marketCapRank,
        maxSupply,
        totalSupply,
        totalVolume,
        capturedAt,
      },
    });

    return snapshot;
  } catch (error) {
    console.log(error, input);
    throw error;
  }
};

export const createManyTokenMarketData = async (
  input: ICreateTokenMarketData[],
) => {
  try {
    const createdSnapshots = await db.tokenMarketData.createMany({
      data: input,
    });

    return createdSnapshots.count;
  } catch (error) {
    console.error(error, input);
    throw error;
  }
};

export const findTokensByCoinGeckoIds = async (tokenIds: string[]) => {
  return await db.token.findMany({
    select: {
      id: true,
      coinGeckoId: true,
      image: true,
      name: true,
      symbol: true,
    },
    where: {
      coinGeckoId: { in: tokenIds },
    },
  });
};
