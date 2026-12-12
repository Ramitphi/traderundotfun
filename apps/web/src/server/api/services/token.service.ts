import type { TTokenPagination, TTokens } from "@coinclash/packages";
import { BATCH_SIZE } from "~/app/_constants.ts";
import { fetchSolanaTokens, upsertToken } from "../modules/token.repository";

export const getSolanaTokens = async (inputData: TTokenPagination) => {
  const { cursor, limit } = inputData;

  const tokens = await fetchSolanaTokens(inputData);

  const nextCursor = tokens.length === limit ? cursor + 1 : null;

  return {
    nextCursor,
    tokens,
  };
};

export const syncTokens = async (tokens: TTokens) => {
  const data: Awaited<ReturnType<typeof upsertToken>>[] = [];

  for (let i = 0; i < tokens.length; i += BATCH_SIZE) {
    const batch = tokens.slice(i, i + BATCH_SIZE);

    const upsertedTokens = batch.map((token) =>
      upsertToken({
        coinGeckoId: token.id,
        image: token.image,
        name: token.name,
        symbol: token.symbol,
      }),
    );

    const result = await Promise.all(upsertedTokens);

    data.push(...result);
  }

  return data;
};

export const syncSolanaTokens = async (inputData: TTokenPagination) => {
  const tokens = await fetchSolanaTokens(inputData);

  return await syncTokens(tokens);
};

export const syncAllSolanaTokens = async () => {
  let hasMore = true;
  let cursor = 1;
  const limit = 250;
  let totalSynced = 0;

  while (hasMore) {
    const tokens = await syncSolanaTokens({ cursor, limit });
    totalSynced += tokens.length;

    if (tokens.length < limit) {
      hasMore = false;
    } else {
      cursor += 1;
    }
  }

  return totalSynced;
};
