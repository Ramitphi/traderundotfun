import { api } from "~/trpc/react";

export const useSearchTokens = (search: string) => {
	const {
		data: searchedTokens,
		isLoading: isSearchLoading,
		isError: isSearchError,
		refetch: refetchSearch,
	} = api.search.searchTokens.useQuery(
		{ search },
		{ enabled: Boolean(search.trim()), staleTime: 60_000 },
	);

	return { searchedTokens, isSearchLoading, isSearchError, refetchSearch };
};
