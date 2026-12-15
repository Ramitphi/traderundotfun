"use client";

import { RUN_FORMAT_CONFIG, RUN_THEME_CONFIG } from "@coinclash/packages";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { api } from "~/trpc/react";
import DraftView from "./DraftView";
import LiveView from "./LiveView";
import {
	ClaimBox,
	HouseSquadsBanner,
	PayoutBanner,
	SprintJourney,
	VerifyPanel,
} from "./OnchainPanels";
import { THEME_STYLES, ThemeFacts, ThemeTile } from "./runThemes";
import { clock, SimulatedBanner, Stat } from "./runUi";

const BellIn = ({ startsAt }: { startsAt: Date }) => {
	const bell = useCountdown(startsAt);

	return (
		<span className="text-warn">
			{bell.isExpired ? "Ringing…" : clock(bell)}
		</span>
	);
};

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

				if (data.status === "DRAFTING") {
					// Ask again right at the bell instead of up to 10 s after it, so
					// the live scores show as soon as the Run starts.
					const startsAt = board.data?.startsAt?.getTime();
					if (!startsAt || board.data?.format === "PRACTICE") return 10_000;

					const serverOffset = data.serverNow - query.dataUpdatedAt;
					const untilBell = startsAt - (Date.now() + serverOffset);

					if (untilBell <= 0) return 2_000;
					return Math.min(10_000, untilBell + 300);
				}
				if (data.live?.settled) return false;

				return 15_000;
			},
			// Keep scores moving when the tab is behind a screen share or
			// another window, not only when it has focus.
			refetchIntervalInBackground: true,
			retry: 2,
		},
	);

	if (board.isLoading || state.isLoading) {
		return <p className="text-dim py-24 text-center text-sm">Loading run…</p>;
	}

	if (!board.data || !state.data) {
		return (
			<div className="py-24 text-center">
				<p className="text-dim text-sm">
					{board.error?.message ?? state.error?.message ?? "Run not found."}
				</p>

				<div className="mt-4 flex justify-center gap-3">
					<button
						className="desk-btn"
						onClick={() => {
							void board.refetch();
							void state.refetch();
						}}
						type="button"
					>
						Try again
					</button>

					<Link className="desk-btn" href="/runs">
						All runs
					</Link>
				</div>
			</div>
		);
	}

	const config = RUN_FORMAT_CONFIG[board.data.format];
	const theme = RUN_THEME_CONFIG[board.data.theme];
	const style = THEME_STYLES[board.data.theme];

	const drafting = state.data.status === "DRAFTING" || !state.data.live;
	const isPractice = board.data.format === "PRACTICE";

	const onPracticePlayed = async (played: string) => {
		const params = new URLSearchParams(searchParams);
		params.set("entry", played);

		router.replace(`${pathname}?${params.toString()}`, { scroll: false });

		// The replayed hour is revealed once the run has been played.
		await utils.run.board.invalidate({ runId });
	};

	return (
		<section className="text-ink p-3 text-[13px]">
			<header className="desk-panel mb-3 flex flex-col md:flex-row md:items-stretch">
				<div className="flex min-w-0 flex-1 items-stretch">
					<ThemeTile theme={board.data.theme} wide />

					<div className="min-w-0 flex-1 px-4 py-2.5">
						<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
							<Link
								className="text-dim hover:text-accent font-mono text-[10px] tracking-widest uppercase"
								href="/runs"
							>
								← All runs
							</Link>

							<span
								className="font-mono text-[10px] font-semibold tracking-widest uppercase"
								style={{ color: style.color }}
							>
								{config.label} · {theme.label} board
							</span>

							<ThemeFacts theme={board.data.theme} />
						</div>

						<h1 className="mt-0.5 text-xl font-semibold tracking-tight">
							{board.data.name}
						</h1>

						<p className="text-dim text-xs">
							{board.data.format === "LOBBY" ? theme.tagline : config.tagline}
						</p>
					</div>
				</div>

				<div className="border-line flex flex-wrap border-t md:border-t-0">
					{drafting && board.data.startsAt && !isPractice ? (
						<Stat label="Bell in">
							<BellIn startsAt={board.data.startsAt} />
						</Stat>
					) : null}

					{drafting && !isPractice ? (
						<Stat label="Players">{state.data.players}</Stat>
					) : null}

					<Stat label="Board">{board.data.tokens.length} tokens</Stat>

					<Stat label="Length">
						{config.durationMinutes >= 60
							? `${config.durationMinutes / 60} hour${config.durationMinutes > 60 ? "s" : ""}`
							: `${config.durationMinutes} min`}
					</Stat>
				</div>
			</header>

			<SimulatedBanner dataSource={board.data.dataSource} />

			<PayoutBanner
				myOnchain={state.data.myOnchain}
				onchain={board.data.onchain}
			/>

			{board.data.format === "SPRINT" ? (
				<SprintJourney
					endsAt={board.data.endsAt}
					onchain={board.data.onchain}
					runId={runId}
					startsAt={board.data.startsAt}
					state={state.data}
					tickSeconds={board.data.tickSeconds}
				/>
			) : null}

			{board.data.format === "SPRINT" && !drafting ? (
				<HouseSquadsBanner paid={board.data.onchain?.staked ?? false} />
			) : null}

			{drafting || !state.data.live ? (
				<DraftView
					board={board.data}
					onPracticePlayed={onPracticePlayed}
					state={state.data}
				/>
			) : (
				<LiveView
					board={board.data}
					claim={
						isPractice ? null : (
							<ClaimBox
								endsAt={board.data.endsAt}
								myOnchain={state.data.myOnchain}
								onchain={board.data.onchain}
								runId={runId}
								tickSeconds={board.data.tickSeconds}
							/>
						)
					}
					key={`${runId}-${entryId ?? ""}`}
					live={state.data.live}
					status={state.data.status === "LIVE" ? "LIVE" : "ENDED"}
				/>
			)}

			{board.data.onchain ? <VerifyPanel runId={runId} /> : null}

			{state.isError && state.data ? (
				<p className="text-warn mt-4 text-center text-xs">
					{state.error.message}
				</p>
			) : null}
		</section>
	);
};

export default RunView;
