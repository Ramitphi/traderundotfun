import type { TTokens } from "@coinclash/packages";
import { tokensSchema } from "@coinclash/packages";
import { env } from "~/env";

export const fetchSolanaTokens = async (): Promise<TTokens> => {
  try {
    const resp = await fetch(
      `${env.COINGECKO_API_URL}/coins/markets?vs_currency=usd&category=solana-ecosystem`,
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
