"use client";

import { useSearchParams } from "next/navigation";
import { useSolanaTokens } from "~/app/_hooks/useSolanaTokens";
import { useSearchTokens } from "../../_hooks/useSearchTokens";
import TokenList from "./TokenList";
import TokenListFooter from "./TokenListFooter";
import TokenSelectionHeader from "./TokenSelectionHeader";

const TokenSelection = () => {
	const searchParams = useSearchParams();

	const search = searchParams.get("search") ?? "";

	const { isSearchError, isSearchLoading, refetchSearch, searchedTokens } =
		useSearchTokens(search);

	const {
		data,
		isLoading,
		isError,
		refetch,
		isFetchingNextPage,
		fetchNextPage,
	} = useSolanaTokens(7, !search);

	const solanaTokens = data?.pages.flatMap(({ tokens }) => tokens) ?? [];

	const totalTokens = solanaTokens.length;

	return (
		<section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
			<TokenSelectionHeader />

			<TokenList
				isError={search ? isSearchError : isError}
				isLoading={search ? isSearchLoading : isLoading}
				refetch={search ? refetchSearch : refetch}
				solanaTokens={search ? (searchedTokens ?? []) : solanaTokens}
			/>

			{search === "" ? (
				<TokenListFooter
					fetchNextPage={fetchNextPage}
					isFetchingNextPage={isFetchingNextPage}
					totalTokens={totalTokens}
				/>
			) : null}
		</section>
	);
};

export default TokenSelection;
