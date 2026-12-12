import type { TTokenPagination } from "@coinclash/packages";
import {
  fetchSolanaPrice,
  fetchSolanaTokens,
  findTokensByCoinGeckoIds,
} from "../modules/token.repository";

export const PLATFORM_CREATION_FEE = 0.5;

export const getSolanaTokens = async (inputData: TTokenPagination) => {
  const { cursor, limit } = inputData;

  const tokens = await fetchSolanaTokens(inputData);

  const nextCursor = tokens.length === limit ? cursor + 1 : null;

  return {
    nextCursor,
    tokens,
  };
};

export const getTokensByIds = async (input: string[]) => {
  return await findTokensByCoinGeckoIds(input);
};

export const calculateTeamCreationFee = async () => {
  const solUsdPrice = await fetchSolanaPrice();

  const LAMPORTS_PER_SOL = 1_000_000_000;

  const feeSol = PLATFORM_CREATION_FEE / solUsdPrice;

  const lamports = Math.ceil(feeSol * LAMPORTS_PER_SOL);

  return {
    PLATFORM_CREATION_FEE,
    lamports,
    solUsdPrice,
    feeSol,
  };
};
