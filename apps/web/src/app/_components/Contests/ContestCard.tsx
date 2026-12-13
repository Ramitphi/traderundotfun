import { type IContest, TEAM_FORMAT_CONFIG } from "@coinclash/packages";
import { useCountdown } from "~/app/_hooks/useCountdown";

interface Props {
	contest: IContest;
}

const ContestCard = ({ contest }: Props) => {
	const tokenLimit = TEAM_FORMAT_CONFIG[contest.format].tokenLimit;

	const durationInMinutes = Math.ceil(
		(contest.endTime.getTime() - contest.startTime.getTime()) / 60_000,
	);

	const filledSopts = contest._count.contestEntries;

	const remainingSpots = contest.size - filledSopts;

	const filledPercentage = (filledSopts / contest.size) * 100;

	const LAMPORTS_PER_SOL = 1_000_000_000;

	const entryFeeSol = Number(contest.entryFee) / LAMPORTS_PER_SOL;

	const prizePoolSol = Number(contest.prizePool) / LAMPORTS_PER_SOL;

	const startCountdown = useCountdown(contest.startTime);
	const endCountdown = useCountdown(contest.endTime);

	console.log({
		entryFee: contest.entryFee,
		prizePool: contest.prizePool,
		entryFeeType: typeof contest.entryFee,
		prizePoolType: typeof contest.prizePool,
	});

	return (
		<article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
			<div className="flex flex-1 flex-col p-5">
				<div className="flex items-center justify-between gap-3">
					<h3 className="truncate font-semibold text-zinc-100">
						{contest.name}
					</h3>

					<span className="flex items-center gap-1.5 rounded-md bg-lime-400/10 px-2.5 py-1 text-xs font-semibold text-lime-400">
						<span className="size-1.5 rounded-full bg-lime-400" />
						{contest.status}
					</span>
				</div>

				<div className="mt-3 flex items-center gap-2 text-xs">
					<span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-300">
						{contest.format}· {tokenLimit} Tokens
					</span>

					<span className="text-zinc-500">{durationInMinutes} Min Contest</span>
				</div>

				{/* Contest details */}
				<div className="mt-6 grid grid-cols-3 gap-3">
					<div>
						<p className="text-xs text-zinc-500">Prize Pool</p>
						<p className="mt-1 text-lg font-bold text-lime-400">
							{prizePoolSol} SOL
						</p>
					</div>

					<div>
						<p className="text-xs text-zinc-500">Entry Fee</p>
						<p className="mt-1 font-semibold text-zinc-100">
							{entryFeeSol} SOL
						</p>
					</div>

					<div>
						<p className="text-xs text-zinc-500">Total Spots</p>
						<p className="mt-1 font-semibold text-zinc-100">{contest.size}</p>
					</div>
				</div>

				{/* Contest occupancy */}
				<div className="mt-6">
					<div className="flex items-center justify-between text-xs">
						<span className="text-zinc-500">
							{filledSopts}/{contest.size} spots filled
						</span>

						<span className="font-medium text-lime-400">
							{remainingSpots} spots left
						</span>
					</div>

					<div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-800">
						<div
							className="h-full rounded-full bg-lime-400"
							style={{ width: `${filledPercentage}%` }}
						/>
					</div>
				</div>
			</div>

			{/* Contest footer */}
			{/* Contest footer */}
			<div className="space-y-4 border-t border-zinc-800 px-5 py-4">
				<div className="grid grid-cols-2 gap-3">
					<div className="rounded-lg border border-zinc-800 bg-zinc-950/50 p-3">
						<p className="text-xs text-zinc-500">Starts in</p>

						<p className="mt-1 font-semibold text-amber-400 tabular-nums">
							{startCountdown.isExpired
								? "Started"
								: startCountdown.formattedTime}
						</p>
					</div>

					<div className="rounded-lg border border-zinc-800 bg-zinc-950/50 p-3">
						<p className="text-xs text-zinc-500">Ends in</p>

						<p className="mt-1 font-semibold text-zinc-100 tabular-nums">
							{endCountdown.isExpired ? "Ended" : endCountdown.formattedTime}
						</p>
					</div>
				</div>

				<button
					className="w-full rounded-lg bg-lime-400 px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
					disabled
					type="button"
				>
					{endCountdown.isExpired
						? "Contest Ended"
						: startCountdown.isExpired
							? "Contest Started"
							: remainingSpots <= 0
								? "Contest Full"
								: "Join Contest"}
				</button>
			</div>
		</article>
	);
};

export default ContestCard;
