import { api } from "~/trpc/react";

export const useSolanaTokens = () => {
  return api.tokens.getSolanaTokens.useQuery();
};
