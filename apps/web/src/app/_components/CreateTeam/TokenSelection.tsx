"use client";

import { useSolanaTokens } from "~/app/_hooks/useSolanaTokens";
import TokenList from "./TokenList";
import TokenListFooter from "./TokenListFooter";
import TokenSelectionHeader from "./TokenSelectionHeader";

const TokenSelection = () => {
	const {
		data,
		isLoading,
		isError,
		refetch,
		isFetchingNextPage,
		fetchNextPage,
	} = useSolanaTokens(7);

	const solanaTokens = data?.pages.flatMap(({ tokens }) => tokens) ?? [];

	const totalTokens = solanaTokens.length;

	return (
		<section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
			<TokenSelectionHeader />

			<TokenList
				isError={isError}
				isLoading={isLoading}
				refetch={refetch}
				solanaTokens={solanaTokens}
			/>

			<TokenListFooter
				fetchNextPage={fetchNextPage}
				isFetchingNextPage={isFetchingNextPage}
				totalTokens={totalTokens}
			/>
		</section>
	);
};

export default TokenSelection;
