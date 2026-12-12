import { useSelectedTokens } from "~/app/_hooks/useSelectedTokens";
import TokenSearch from "./TokenSearch";

const TokenSelectionHeader = () => {
	const { uniqueTokenIds } = useSelectedTokens();
	return (
		<div className="shrink-0 border-b border-zinc-800 p-5">
			<div className="flex items-center justify-between gap-3">
				<h2 className="text-lg font-semibold">Select Tokens</h2>

				<span className="rounded-md bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-400">
					{uniqueTokenIds.length}/5 Selected
				</span>
			</div>

			<p className="mt-1 text-sm text-zinc-500">
				Choose exactly 5 unique tokens for your lineup.
			</p>

			<TokenSearch />
		</div>
	);
};

export default TokenSelectionHeader;
