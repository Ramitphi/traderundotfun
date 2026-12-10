import { env } from "~/env";

export const fetchSolanaTokens = async () => {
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

    return data;
  } catch (error) {
    console.log("error", error);

    throw error;
  }
};
