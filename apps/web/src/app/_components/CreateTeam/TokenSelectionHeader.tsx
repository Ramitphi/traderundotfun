import { TEAM_FORMAT_CONFIG, TEAM_ROLE_CONFIG } from "@coinclash/packages";
import { useSelectedTokens } from "~/app/_hooks/useSelectedTokens";
import { useTeamStore } from "~/app/_stores/team.store";
import TokenSearch from "./TokenSearch";

const TokenSelectionHeader = () => {
	const { uniqueTokenIds, nextRole } = useSelectedTokens();

	const { selectedFormat } = useTeamStore();

	const { tokenLimit } = TEAM_FORMAT_CONFIG[selectedFormat];
	return (
		<div className="shrink-0 border-b border-zinc-800 p-5">
			<div className="flex items-center justify-between gap-3">
				<h2 className="text-lg font-semibold">Select Tokens</h2>

				<span className="rounded-md bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-400">
					{uniqueTokenIds.length}/{tokenLimit} Selected
				</span>
			</div>

			<p className="mt-1 text-sm text-zinc-500">
				{nextRole ? (
					<>
						Next pick goes to{" "}
						<span className="font-semibold text-lime-400">
							{TEAM_ROLE_CONFIG[nextRole].label}
						</span>
						. {TEAM_ROLE_CONFIG[nextRole].tagline}
					</>
				) : (
					"Every role is filled. Swap roles in your lineup or create the team."
				)}
			</p>

			<TokenSearch />
		</div>
	);
};

export default TokenSelectionHeader;
