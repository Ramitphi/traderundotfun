import { api } from "~/trpc/react";

export const useSolanaTokens = () => {
  return api.tokens.getSolanaTokens.useInfiniteQuery(
    { limit: 20 },
    {
      initialCursor: 1,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    },
  );
};
