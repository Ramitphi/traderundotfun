import { fetchSolanaTokens } from "./token.repository";

export const getSolanaTokens = async () => {
  return await fetchSolanaTokens();
};
