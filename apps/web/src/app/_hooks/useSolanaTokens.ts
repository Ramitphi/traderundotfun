import { api } from "~/trpc/react";

export const useSolanaTokens = (limit: number) => {
	return api.tokens.getSolanaTokens.useInfiniteQuery(
		{ limit },
		{
			initialCursor: 1,
			getNextPageParam: (lastPage) => lastPage.nextCursor,
		},
	);
};
