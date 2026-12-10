import type { TTokenPagination } from "@coinclash/packages";
import { fetchSolanaTokens } from "./token.repository";

export const getSolanaTokens = async (inputData: TTokenPagination) => {
  return await fetchSolanaTokens(inputData);
};
