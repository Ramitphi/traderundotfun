"use client";

import { TEAM_FORMAT_CONFIG, TEAM_ROLE_CONFIG } from "@coinclash/packages";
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
				{teamFormat.map(({ label, tokenLimit, value, roles, isAvailable }) => (
					<button
						className={`cursor-pointer rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
							selectedFormat === value
								? "border-lime-400 bg-lime-400/5"
								: "border-zinc-800 bg-zinc-900/30 hover:border-zinc-600 disabled:hover:border-zinc-800"
						}`}
						disabled={!isAvailable}
						key={value}
						onClick={() => {
							if (value === selectedFormat) return;
							clearSelectedTokens();
							setSelectedFormat(value);
						}}
						type="button"
					>
						<div className="flex items-center justify-between gap-2">
							<p
								className={`text-sm font-bold uppercase ${
									selectedFormat === value ? "text-lime-400" : "text-zinc-300"
								}`}
							>
								{label}
							</p>

							{!isAvailable ? (
								<span className="rounded-md bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-zinc-400 uppercase">
									Coming soon
								</span>
							) : null}
						</div>

						<p className="mt-1 text-xs text-zinc-400">{tokenLimit} Tokens</p>

						{roles.length > 0 ? (
							<p className="mt-2 hidden text-[11px] leading-relaxed text-zinc-500 sm:block">
								{roles.map((role) => TEAM_ROLE_CONFIG[role].label).join(" · ")}
							</p>
						) : null}
					</button>
				))}
			</div>
		</section>
	);
};

export default TeamFormatSelector;
