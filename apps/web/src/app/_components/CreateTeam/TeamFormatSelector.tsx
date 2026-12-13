"use client";

import { TEAM_FORMAT_CONFIG } from "@coinclash/packages";
import { useSelectedTokens } from "~/app/_hooks/useSelectedTokens";
import { useTeamStore } from "~/app/_stores/team.store";

const TeamFormatSelector = () => {
	const teamFormat = Object.values(TEAM_FORMAT_CONFIG);

	const { selectedFormat, setSelectedFormat } = useTeamStore();

	const { clearSelectedTokens } = useSelectedTokens();
	return (
		<section className="mb-6 shrink-0">
			<h2 className="mb-3 text-sm font-semibold text-zinc-300">
				Select team format
			</h2>

			<div className="grid grid-cols-3 gap-3">
				{teamFormat.map(({ label, tokenLimit, value }) => (
					<button
						className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
							selectedFormat === value
								? "border-lime-400 bg-lime-400/5"
								: "border-zinc-800 bg-zinc-900/30 hover:border-zinc-600"
						}`}
						key={value}
						onClick={() => {
							if (value === selectedFormat) return;
							clearSelectedTokens();
							setSelectedFormat(value);
						}}
						type="button"
					>
						<p
							className={`text-sm font-bold uppercase ${
								selectedFormat === value ? "text-lime-400" : "text-zinc-300"
							}`}
						>
							{label}
						</p>
						<p className="mt-1 text-xs text-zinc-400">{tokenLimit} Tokens</p>
					</button>
				))}
			</div>
		</section>
	);
};

export default TeamFormatSelector;
