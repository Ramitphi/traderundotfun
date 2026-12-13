import {
	type ITeam,
	TEAM_FORMAT_CONFIG,
	TEAM_ROLE_CONFIG,
} from "@coinclash/packages";
import Image from "next/image";

interface Props {
	team: ITeam;
}

const PAYMENT_STATUS_CONFIG = {
	CONFIRMED: {
		label: "Confirmed",
		textColor: "text-emerald-400",
		dotColor: "bg-emerald-400",
	},
	PENDING: {
		label: "Pending",
		textColor: "text-amber-400",
		dotColor: "bg-amber-400",
	},
	FAILED: {
		label: "Failed",
		textColor: "text-red-400",
		dotColor: "bg-red-400",
	},
	UNAVAILABLE: {
		label: "Unavailable",
		textColor: "text-zinc-500",
		dotColor: "bg-zinc-500",
	},
} as const;

const TeamCard = ({ team }: Props) => {
	const { tokenLimit } = TEAM_FORMAT_CONFIG[team.format];

	const completionPercentage = Math.min(
		100,
		Math.round((team.coinGeckoIds.length / tokenLimit) * 100),
	);

	const roleByToken = new Map(
		team.picks.map(({ coinGeckoId, role }) => [coinGeckoId, role]),
	);

	const paymentStatus =
		PAYMENT_STATUS_CONFIG[team.transaction?.status ?? "UNAVAILABLE"];

	return (
		<article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
			<div className="flex flex-1 flex-col p-5">
				<div className="flex items-center justify-between gap-3">
					<h3 className="truncate font-semibold text-zinc-100">{team.name}</h3>

					<span className="rounded-md border border-lime-400/20 bg-lime-400/10 px-2.5 py-1 text-xs font-semibold text-lime-400">
						{team.format}
					</span>
				</div>

				<p className="mt-1 text-xs text-zinc-500">
					Created on{" "}
					{team.createdAt.toLocaleDateString("en-IN", {
						day: "numeric",
						month: "short",
						year: "numeric",
					})}
				</p>

				<div className="mt-6">
					<p className="mb-3 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
						Your lineup
					</p>

					<div className="grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-2">
						{team.coinGeckoIds.map((id, index) => {
							const token = team.tokens[index];

							const role = roleByToken.get(id);

							return (
								<div
									className="flex min-w-0 flex-col items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 p-2"
									key={id}
								>
									{token?.image ? (
										<Image
											alt={token.name}
											className="size-9 rounded-full object-cover"
											height={36}
											src={token.image}
											width={36}
										/>
									) : (
										<div className="flex size-9 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold text-zinc-300">
											{token?.symbol.slice(0, 2).toUpperCase() ?? "?"}
										</div>
									)}

									<span
										className="max-w-full truncate text-[10px] font-medium text-zinc-400 uppercase"
										title={token?.name ?? id}
									>
										{token?.symbol ?? id}
									</span>

									{role ? (
										<span className="max-w-full truncate rounded bg-lime-400/10 px-1.5 py-0.5 text-[9px] font-semibold text-lime-400 uppercase">
											{TEAM_ROLE_CONFIG[role].label}
										</span>
									) : null}
								</div>
							);
						})}
					</div>
				</div>

				<div className="mt-auto flex items-center justify-between pt-5 text-xs">
					<span className="text-zinc-500">Team completion</span>

					<span className="font-medium text-lime-400">
						{team.coinGeckoIds.length}/{tokenLimit} Tokens
					</span>
				</div>

				<div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
					<div
						className="h-full rounded-full bg-lime-400 transition-all duration-300"
						style={{ width: `${completionPercentage}%` }}
					/>
				</div>
			</div>

			<div className="shrink-0 border-t border-zinc-800 p-5">
				<div className="mb-4 flex items-center justify-between text-xs">
					<span className="text-zinc-500">Payment status</span>

					<span
						className={`flex items-center gap-1.5 ${paymentStatus.textColor}`}
					>
						<span
							className={`size-1.5 rounded-full ${paymentStatus.dotColor}`}
						/>
						{paymentStatus.label}
					</span>
				</div>

				<button
					className="h-10 w-full cursor-not-allowed rounded-lg bg-zinc-800 text-sm font-semibold text-zinc-500"
					disabled
					type="button"
				>
					Join Contest
				</button>
			</div>
		</article>
	);
};

export default TeamCard;
