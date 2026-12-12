import type { useSolanaTokens } from "~/app/_hooks/useSolanaTokens";

interface Props {
	totalTokens: number;
	fetchNextPage: ReturnType<typeof useSolanaTokens>["fetchNextPage"];
	isFetchingNextPage: boolean;
}

const TokenListFooter = ({
	totalTokens,
	isFetchingNextPage,
	fetchNextPage,
}: Props) => {
	return (
		<div className="flex shrink-0 items-center justify-between border-t border-zinc-800 px-5 py-4">
			<p className="text-xs text-zinc-500">Showing {totalTokens} Tokens</p>

			<button
				className="cursor-pointer rounded-md border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-lime-400 hover:text-lime-400"
				disabled={isFetchingNextPage}
				onClick={() => fetchNextPage()}
				type="button"
			>
				{isFetchingNextPage ? <>Loading tokens...</> : "Load More"}
			</button>
		</div>
	);
};

export default TokenListFooter;
