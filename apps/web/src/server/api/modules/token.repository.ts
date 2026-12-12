import type { TTokenPagination, TTokens } from "@coinclash/packages";
import { tokensSchema } from "@coinclash/packages";
import z from "zod";
import { env } from "~/env";
import { db } from "~/server/db";

export interface IUpsertToken {
  coinGeckoId: string;
  name: string;
  symbol: string;
  image: string;
}

export const solanaPriceSchema = z.object({
  solana: z.object({
    usd: z.number().positive(),
  }),
});

export type TSolanaPrice = z.infer<typeof solanaPriceSchema>;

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

export const fetchSolanaPrice = async () => {
  const resp = await fetch(
    `${env.COINGECKO_API_URL}/simple/price?ids=solana&vs_currencies=usd`,
    {
      headers: {
        "x-cg-pro-api-key": env.COINGECKO_API_KEY,
      },
    },
  );

  if (!resp.ok) {
    throw new Error("Error in Api");
  }

  const data = await resp.json();

  const parsedData = solanaPriceSchema.parse(data);

  return parsedData.solana.usd;
};
