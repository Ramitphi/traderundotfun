import { TEAM_FORMAT_CONFIG, type TTokens } from "@coinclash/packages";
import { useSelectedTokens } from "~/app/_hooks/useSelectedTokens";
import type { useSolanaTokens } from "~/app/_hooks/useSolanaTokens";
import { formatPercentage, formatPrice } from "~/app/_utils/helpers";
import { useTeamStore } from "../../_stores/team.store";

interface Props {
	refetch: ReturnType<typeof useSolanaTokens>["refetch"];
	isError: boolean;
	isLoading: boolean;
	solanaTokens: TTokens;
}

const TokenList = ({ solanaTokens, isLoading, isError, refetch }: Props) => {
	const { uniqueTokenIds, selectToken, unselectToken } = useSelectedTokens();

	const { selectedFormat } = useTeamStore();

	const { tokenLimit } = TEAM_FORMAT_CONFIG[selectedFormat];

	return (
		<div className="min-h-0 flex-1 overflow-auto">
			<table className="w-full min-w-120 text-left text-sm">
				<thead className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-900 text-xs text-zinc-500">
					<tr>
						<th className="px-5 py-4 font-medium" scope="col">
							Token
						</th>

						<th className="px-4 py-4 font-medium" scope="col">
							Price
						</th>

						<th className="px-4 py-4 font-medium" scope="col">
							24h Change
						</th>

						<th className="px-5 py-4 text-right font-medium" scope="col">
							Action
						</th>
					</tr>
				</thead>

				<tbody className="divide-y divide-zinc-800">
					{isLoading ? (
						<tr>
							<td
								className="py-12 text-center text-sm text-zinc-400"
								colSpan={4}
							>
								Loading tokens...
							</td>
						</tr>
					) : isError && solanaTokens.length === 0 ? (
						<tr>
							<td
								className="py-12 text-center text-sm text-zinc-400"
								colSpan={4}
							>
								<div className="flex flex-col items-center justify-center gap-4 py-24">
									<h3 className="text-lg font-semibold text-white">
										Unable to load markets
									</h3>

									<p className="text-sm text-zinc-500">
										Something went wrong. Please try again.
									</p>

									<button
										className="rounded-lg bg-zinc-800 px-5 py-2 text-sm text-white hover:bg-zinc-700"
										onClick={() => refetch()}
										type="button"
									>
										Try Again
									</button>
								</div>
							</td>
						</tr>
					) : solanaTokens.length === 0 ? (
						<tr>
							<td
								className="py-12 text-center text-sm text-zinc-400"
								colSpan={4}
							>
								<div className="flex flex-col items-center justify-center py-24">
									<h3 className="text-lg font-semibold text-white">
										No tokens found
									</h3>

									<p className="mt-2 text-sm text-zinc-500">
										No market data is available right now.
									</p>
								</div>
							</td>
						</tr>
					) : (
						solanaTokens.map((token) => {
							const isSelected = uniqueTokenIds.includes(token.id);
							return (
								<tr
									className="transition-colors hover:bg-zinc-800/30"
									key={token.id}
								>
									<td className="px-5 py-4">
										<div className="flex items-center gap-3">
											<div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-xs font-bold text-lime-400">
												{token.symbol}
											</div>

											<div>
												<p className="font-medium text-white">{token.name}</p>

												<p className="mt-0.5 text-xs text-zinc-500">
													{token.symbol}
												</p>
											</div>
										</div>
									</td>

									<td className="px-4 py-4 font-medium whitespace-nowrap tabular-nums">
										{formatPrice(token.current_price)}
									</td>

									<td
										className={`px-4 py-4 font-medium whitespace-nowrap tabular-nums ${
											token.price_change_percentage_24h === null ||
											token.price_change_percentage_24h === 0
												? "text-zinc-400"
												: token.price_change_percentage_24h < 0
													? "text-red-400"
													: "text-green-400"
										}`}
									>
										{formatPercentage(token.price_change_percentage_24h)}
									</td>

									<td className="px-5 py-4 text-right">
										<button
											aria-label={`${isSelected ? `Remove ${token.name}` : `Add ${token.name}`}`}
											className={`w-20 cursor-pointer rounded-md border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
												isSelected
													? "border-lime-400/30 bg-lime-400/10 text-lime-400"
													: "border-zinc-700 text-zinc-300 hover:border-lime-400 hover:text-lime-400"
											}`}
											disabled={
												uniqueTokenIds.length >= tokenLimit && !isSelected
											}
											onClick={() => {
												isSelected
													? unselectToken(token.id)
													: selectToken(token.id);
											}}
											type="button"
										>
											{isSelected ? "- Remove" : "+ Add"}
										</button>
									</td>
								</tr>
							);
						})
					)}
				</tbody>
			</table>
		</div>
	);
};

export default TokenList;
