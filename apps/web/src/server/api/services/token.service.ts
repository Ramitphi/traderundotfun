import {
  type ICreateTokenMarketData,
  sanitizeMarketValue,
  type TTokenPagination,
  type TTokens,
} from "@coinclash/packages";
import { BATCH_SIZE } from "~/constants";
import {
  createManyTokenMarketData,
  fetchSolanaTokens,
  upsertToken,
} from "../modules/token.repository";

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
  const capturedAt = new Date();
  const page = inputData.cursor;

  console.time(`Page ${page} - fetchTokens`);
  const tokens = await fetchSolanaTokens(inputData);
  console.timeEnd(`Page ${page} - fetchTokens`);

  console.time(`Page ${page} - syncTokens`);
  const dbTokens = await syncTokens(tokens);
  console.timeEnd(`Page ${page} - syncTokens`);

  console.time(`Page ${page} - prepareMarketData`);
  const marketDataSnapshots = prepareTokenMarketData(
    tokens,
    dbTokens,
    capturedAt,
  );
  console.timeEnd(`Page ${page} - prepareMarketData`);

  console.time(`Page ${page} - syncMarketData`);
  const snapshotCount = await syncTokenMarketData(marketDataSnapshots);
  console.timeEnd(`Page ${page} - syncMarketData`);

  return { dbTokens, snapshotCount };
};

export const syncAllSolanaTokens = async () => {
  let hasMore = true;
  let cursor = 1;
  const limit = 250;
  let totalSynced = 0;
  let totalSnapshots = 0;

  while (hasMore) {
    const { dbTokens, snapshotCount } = await syncSolanaTokens({
      cursor,
      limit,
    });
    totalSynced += dbTokens.length;
    totalSnapshots += snapshotCount;

    if (dbTokens.length < limit) {
      hasMore = false;
    } else {
      cursor += 1;
    }
  }

  return { totalSynced, totalSnapshots };
};

export const syncTokenMarketData = async (
  marketData: ICreateTokenMarketData[],
) => {
  const count = await createManyTokenMarketData(marketData);

  return count;
};

export const prepareTokenMarketData = (
  tokens: TTokens,
  dbTokens: Awaited<ReturnType<typeof syncTokens>>,
  capturedAt: Date,
) => {
  const modifiedTokens: ICreateTokenMarketData[] = tokens.map((token) => {
    const dbToken = dbTokens.find(
      ({ coinGeckoId }) => coinGeckoId === token.id,
    );

    if (!dbToken) {
      throw new Error(`Token not found: ${token.id}`);
    }

    return {
      ath: sanitizeMarketValue(token.ath),
      atl: sanitizeMarketValue(token.atl),
      currentPrice: sanitizeMarketValue(token.current_price),
      high24h: sanitizeMarketValue(token.high_24h),
      low24h: sanitizeMarketValue(token.low_24h),
      marketCap: sanitizeMarketValue(token.market_cap),
      marketCapRank: token.market_cap_rank,
      maxSupply: sanitizeMarketValue(token.max_supply),
      totalSupply: sanitizeMarketValue(token.total_supply),
      totalVolume: sanitizeMarketValue(token.total_volume),
      tokenId: dbToken.id,
      capturedAt,
    };
  });

  return modifiedTokens;
};
