"use client";

import { RUN_FORMAT_CONFIG, RUN_RULES } from "@coinclash/packages";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { api, type RouterOutputs } from "~/trpc/react";

type TRunSummary = RouterOutputs["run"]["list"][number];

const STATUS_STYLES = {
	DRAFTING: { label: "Drafting", className: "bg-amber-400/10 text-amber-300" },
	LIVE: { label: "Live", className: "bg-lime-400/10 text-lime-400" },
	ENDED: { label: "Final", className: "bg-zinc-800 text-zinc-400" },
} as const;

const RunCard = ({ run }: { run: TRunSummary }) => {
	const config = RUN_FORMAT_CONFIG[run.format];
	const status = STATUS_STYLES[run.status];

	const bell = useCountdown(run.startsAt);
	const end = useCountdown(run.endsAt);

	return (
		<Link
			className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 transition-colors hover:border-lime-400/50"
			href={`/runs/${run.id}`}
		>
			<div className="flex items-center justify-between gap-3">
				<h3 className="truncate font-semibold text-zinc-100">{run.name}</h3>

				<span
					className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${status.className}`}
				>
					{run.status === "LIVE" ? (
						<span className="size-1.5 animate-pulse rounded-full bg-lime-400" />
					) : null}
					{status.label}
				</span>
			</div>

			<p className="mt-1 text-xs text-zinc-500">{config.tagline}</p>

			<div className="mt-5 grid grid-cols-3 gap-3 text-sm">
				<div>
					<p className="text-xs text-zinc-500">
						{run.status === "DRAFTING"
							? "Bell in"
							: run.status === "LIVE"
								? "Ends in"
								: "Ended"}
					</p>
					<p className="mt-1 font-semibold text-zinc-100 tabular-nums">
						{run.status === "DRAFTING"
							? bell.formattedTime
							: run.status === "LIVE"
								? end.formattedTime
								: run.endsAt.toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit",
									})}
					</p>
				</div>

				<div>
					<p className="text-xs text-zinc-500">Players</p>
					<p className="mt-1 font-semibold text-zinc-100 tabular-nums">
						{run.players}
						<span className="text-zinc-500">/{run.maxPlayers}</span>
					</p>
				</div>

				<div>
					<p className="text-xs text-zinc-500">Board</p>
					<p className="mt-1 font-semibold text-zinc-100 tabular-nums">
						{run.tokenCount} tokens
					</p>
				</div>
			</div>

			<span className="mt-5 rounded-lg bg-lime-400 px-4 py-2.5 text-center text-sm font-semibold text-black">
				{run.status === "DRAFTING"
					? run.joined
						? "Edit your squad"
						: "Draft your squad"
					: run.status === "LIVE"
						? "Watch live"
						: "See the result"}
			</span>
		</Link>
	);
};

const RunsHome = () => {
	const router = useRouter();

	const { isConnected, connect } = useTradeWallet();

	const {
		data: runs,
		isLoading,
		isError,
		refetch,
	} = api.run.list.useQuery(undefined, { refetchInterval: 30_000 });

	const practice = api.run.createPractice.useMutation({
		onSuccess: ({ runId }) => router.push(`/runs/${runId}`),
	});

	const duel = api.run.createDuel.useMutation({
		onSuccess: ({ runId }) => router.push(`/runs/${runId}`),
	});

	const open = runs?.filter(({ status }) => status !== "ENDED") ?? [];
	const finished = runs?.filter(({ status }) => status === "ENDED") ?? [];

	return (
		<section className="mx-auto w-full max-w-7xl p-6">
			<header className="mb-8">
				<p className="mb-2 text-xs font-semibold tracking-widest text-lime-400 uppercase">
					Fantasy league for the long tail
				</p>

				<h1 className="text-3xl font-bold tracking-tight">Runs</h1>

				<p className="mt-2 max-w-2xl text-sm text-zinc-400">
					Draft {RUN_RULES.squadSize} small Solana tokens under a{" "}
					{RUN_RULES.heatBudget}-heat budget, name a Captain and a Short, then
					outscore the room. Every token is scored against the rest of the
					board, so you win by picking better, not by the market going up.
				</p>

				<div className="mt-5 flex flex-wrap gap-3">
					<button
						className="cursor-pointer rounded-lg bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-lime-300 disabled:cursor-wait disabled:opacity-60"
						disabled={practice.isPending}
						onClick={() => practice.mutate()}
						type="button"
					>
						{practice.isPending
							? "Starting the Time Machine…"
							: "Try it now: Time Machine (60 seconds)"}
					</button>

					<button
						className="cursor-pointer rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-lime-400 hover:text-lime-400 disabled:cursor-wait disabled:opacity-60"
						disabled={duel.isPending}
						onClick={() => (isConnected ? duel.mutate() : connect())}
						type="button"
					>
						{duel.isPending
							? "Creating duel…"
							: isConnected
								? "Challenge a friend to a Duel"
								: "Connect wallet to Duel"}
					</button>
				</div>

				{practice.error || duel.error ? (
					<p className="mt-3 text-sm text-red-400">
						{(practice.error ?? duel.error)?.message}
					</p>
				) : null}
			</header>

			<h2 className="mb-4 text-sm font-medium text-zinc-300">Open now</h2>

			{isLoading ? (
				<p className="py-12 text-center text-sm text-zinc-500">
					Building today's boards from live market data…
				</p>
			) : isError ? (
				<div className="py-12 text-center">
					<p className="text-sm text-zinc-400">Could not load runs.</p>
					<button
						className="mt-3 cursor-pointer rounded-lg bg-zinc-800 px-5 py-2 text-sm text-white hover:bg-zinc-700"
						onClick={() => refetch()}
						type="button"
					>
						Try again
					</button>
				</div>
			) : open.length === 0 ? (
				<p className="py-12 text-center text-sm text-zinc-500">
					No runs are open right now. The Time Machine is always available.
				</p>
			) : (
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
					{open.map((run) => (
						<RunCard key={run.id} run={run} />
					))}
				</div>
			)}

			{finished.length > 0 ? (
				<>
					<h2 className="mt-10 mb-4 text-sm font-medium text-zinc-300">
						Just finished
					</h2>

					<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
						{finished.map((run) => (
							<RunCard key={run.id} run={run} />
						))}
					</div>
				</>
			) : null}
		</section>
	);
};

export default RunsHome;
