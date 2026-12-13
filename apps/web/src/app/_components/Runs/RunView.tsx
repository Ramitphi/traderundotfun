"use client";

import { RUN_FORMAT_CONFIG } from "@coinclash/packages";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { api } from "~/trpc/react";
import DraftView from "./DraftView";
import LiveView from "./LiveView";
import { SimulatedBanner } from "./runUi";

const RunView = ({ runId }: { runId: string }) => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const utils = api.useUtils();

	// An anonymous Time Machine player is recognised by the entry id in the URL.
	const entryId = searchParams.get("entry") ?? undefined;

	const board = api.run.board.useQuery({ runId }, { staleTime: 60_000 });

	const state = api.run.state.useQuery(
		{ runId, entryId },
		{
			// Poll while something can still change; a settled run is final.
			refetchInterval: ({ state: query }) => {
				const data = query.data;

				if (!data) return 10_000;
				if (data.status === "DRAFTING") return 10_000;
				if (data.live?.settled) return false;

				return 15_000;
			},
			retry: 2,
		},
	);

	if (board.isLoading || state.isLoading) {
		return (
			<p className="py-24 text-center text-sm text-zinc-500">Loading run…</p>
		);
	}

	if (!board.data || !state.data) {
		return (
			<div className="py-24 text-center">
				<p className="text-sm text-zinc-400">
					{board.error?.message ?? state.error?.message ?? "Run not found."}
				</p>

				<div className="mt-4 flex justify-center gap-3">
					<button
						className="cursor-pointer rounded-lg bg-zinc-800 px-5 py-2 text-sm text-white hover:bg-zinc-700"
						onClick={() => {
							void board.refetch();
							void state.refetch();
						}}
						type="button"
					>
						Try again
					</button>

					<Link
						className="rounded-lg border border-zinc-700 px-5 py-2 text-sm text-zinc-200 hover:border-lime-400"
						href="/runs"
					>
						All runs
					</Link>
				</div>
			</div>
		);
	}

	const config = RUN_FORMAT_CONFIG[board.data.format];

	const onPracticePlayed = async (played: string) => {
		const params = new URLSearchParams(searchParams);
		params.set("entry", played);

		router.replace(`${pathname}?${params.toString()}`, { scroll: false });

		// The replayed hour is revealed once the run has been played.
		await utils.run.board.invalidate({ runId });
	};

	return (
		<section className="mx-auto w-full max-w-7xl p-6">
			<header className="mb-6">
				<Link
					className="text-xs text-zinc-500 hover:text-lime-400"
					href="/runs"
				>
					← All runs
				</Link>

				<div className="mt-2 flex flex-wrap items-end justify-between gap-3">
					<div>
						<h1 className="text-2xl font-bold tracking-tight">
							{board.data.name}
						</h1>
						<p className="mt-1 text-sm text-zinc-400">{config.tagline}</p>
					</div>

					<p className="text-xs text-zinc-500">
						{config.durationMinutes >= 60
							? `${config.durationMinutes / 60} hour${config.durationMinutes > 60 ? "s" : ""}`
							: `${config.durationMinutes} minutes`}{" "}
						· scores every{" "}
						{board.data.tickSeconds === 60
							? "minute"
							: `${board.data.tickSeconds / 60} minutes`}
					</p>
				</div>
			</header>

			<SimulatedBanner dataSource={board.data.dataSource} />

			{state.data.status === "DRAFTING" || !state.data.live ? (
				<DraftView
					board={board.data}
					onPracticePlayed={onPracticePlayed}
					state={state.data}
				/>
			) : (
				<LiveView
					board={board.data}
					key={`${runId}-${entryId ?? ""}`}
					live={state.data.live}
					status={state.data.status === "LIVE" ? "LIVE" : "ENDED"}
				/>
			)}

			{state.isError && state.data ? (
				<p className="mt-4 text-center text-xs text-amber-300">
					{state.error.message}
				</p>
			) : null}
		</section>
	);
};

export default RunView;
