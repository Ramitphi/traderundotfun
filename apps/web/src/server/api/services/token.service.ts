import type { TTokenPagination } from "@coinclash/packages";
import { fetchSolanaTokens } from "../modules/token.repository";

export const getSolanaTokens = async (inputData: TTokenPagination) => {
  const { cursor, limit } = inputData;

  const tokens = await fetchSolanaTokens(inputData);

  const nextCursor = tokens.length === limit ? cursor + 1 : null;

  return {
    nextCursor,
    tokens,
  };
};
