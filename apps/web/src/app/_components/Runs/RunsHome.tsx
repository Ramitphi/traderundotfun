"use client";

import {
	DUEL_STAKES_SOL,
	LOBBY_SLOT_MS,
	RUN_FORMAT_CONFIG,
	RUN_RULES,
	RUN_THEME_CONFIG,
	RUN_THEMES,
	upcomingLobbies,
} from "@coinclash/packages";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { solLabel } from "~/onchain/seal";
import { api, type RouterOutputs } from "~/trpc/react";
import { SprintCue, useWelcomeTour, WelcomeTour } from "./Onboarding";
import { THEME_STYLES, ThemeFacts, ThemeIcon, ThemeTile } from "./runThemes";
import { clock } from "./runUi";

type TRunSummary = RouterOutputs["run"]["list"][number];

const STATUS_STYLES = {
	DRAFTING: { label: "Drafting", className: "text-warn" },
	LIVE: { label: "Live", className: "text-accent" },
	ENDED: { label: "Final", className: "text-dim" },
} as const;

const clockTime = (date: Date) =>
	date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const durationLabel = (minutes: number) =>
	minutes >= 60
		? `${minutes / 60} hour${minutes > 60 ? "s" : ""}`
		: `${minutes} min`;

const CELL = "border-line flex flex-col justify-center border-l px-3 py-2.5";

/** One open Run as a row: theme tile, what it is, its numbers and the way in. */
const RunRow = ({ run }: { run: TRunSummary }) => {
	const format = RUN_FORMAT_CONFIG[run.format];
	const theme = RUN_THEME_CONFIG[run.theme];
	const { color } = THEME_STYLES[run.theme];
	const status = STATUS_STYLES[run.status];

	const bell = useCountdown(run.startsAt);
	const end = useCountdown(run.endsAt);

	// A Lobby is known by its board theme; other formats by what they are.
	const isLobby = run.format === "LOBBY";
	const drafting = run.status === "DRAFTING";

	return (
		<li className="border-line border-b last:border-b-0">
			<Link
				className="group hover:bg-raised flex flex-col transition-colors md:flex-row md:items-stretch"
				href={`/runs/${run.id}`}
			>
				<div className="flex min-w-0 flex-1 items-stretch">
					<ThemeTile theme={run.theme} />

					<div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-4 py-2.5">
						<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
							<span
								className="font-mono text-[10px] font-semibold tracking-widest uppercase"
								style={{ color }}
							>
								{format.label} · {durationLabel(format.durationMinutes)}
							</span>

							<ThemeFacts theme={run.theme} />
						</div>

						<h3 className="text-ink flex items-center gap-2 truncate text-[17px] leading-tight font-semibold">
							{isLobby ? theme.label : run.name.replace(" · Paid", "")}
							{run.entryFeeLamports !== "0" ? (
								<span className="desk-tag border-warn/60 text-warn text-[10px]">
									Paid · devnet SOL
								</span>
							) : isLobby ? (
								<span className="desk-tag text-dim text-[10px]">Free</span>
							) : null}
						</h3>

						<p className="text-dim text-xs">
							{isLobby ? theme.tagline : format.tagline}
						</p>
					</div>
				</div>

				<div className="border-line grid grid-cols-2 border-t sm:grid-cols-[1fr_1fr_1fr_1fr_1.8fr] md:w-[640px] md:shrink-0 md:border-t-0">
					<div className={`${CELL} border-l-0 md:border-l`}>
						<span className="desk-label">Status</span>
						<span
							className={`flex items-center gap-1.5 font-mono font-semibold ${status.className}`}
						>
							{run.status === "LIVE" ? (
								<span className="size-1.5 animate-pulse rounded-full bg-current" />
							) : null}
							{status.label}
						</span>
					</div>

					<div className={CELL}>
						<span className="desk-label">
							{drafting
								? "Bell in"
								: run.status === "LIVE"
									? "Ends in"
									: "Ended"}
						</span>
						<span className="text-ink font-mono text-[17px] font-semibold tabular-nums">
							{drafting
								? clock(bell)
								: run.status === "LIVE"
									? clock(end)
									: clockTime(run.endsAt)}
						</span>
					</div>

					<div className={`${CELL} gap-1 border-l-0 sm:border-l`}>
						<span className="desk-label">Players</span>
						<span className="text-ink font-mono font-semibold tabular-nums">
							{run.players}
							<span className="text-mute">/{run.maxPlayers}</span>
						</span>
						<span aria-hidden="true" className="bg-edge block h-[3px]">
							<span
								className="block h-full"
								style={{
									backgroundColor: color,
									width: `${Math.min(100, (run.players / Math.max(1, run.maxPlayers)) * 100)}%`,
								}}
							/>
						</span>
					</div>

					<div className={CELL}>
						<span className="desk-label">Entry</span>
						{run.entryFeeLamports !== "0" ? (
							<span className="text-ink font-mono font-semibold tabular-nums">
								{solLabel(run.entryFeeLamports)} SOL
								<span className="text-mute block text-[10px] font-normal">
									devnet{run.entryFeeUsd ? ` · ≈$${run.entryFeeUsd}` : ""}
								</span>
							</span>
						) : (
							<span className="text-accent font-mono font-semibold">Free</span>
						)}
					</div>

					<div className="border-line col-span-2 flex items-center border-t p-3 sm:col-span-1 sm:border-t-0 sm:border-l">
						<span
							className={`desk-btn group-hover:border-accent w-full px-2 whitespace-nowrap ${drafting ? "desk-btn-primary" : "group-hover:text-accent"}`}
						>
							{drafting
								? run.joined
									? "Edit your squad"
									: "Draft your squad"
								: run.status === "LIVE"
									? "Watch live"
									: "See the result"}{" "}
							→
						</span>
					</div>
				</div>
			</Link>
		</li>
	);
};

/** The Lobby playing now and the ones after it, one full turn of the themes. */
const ThemeRotation = ({ runs }: { runs: TRunSummary[] }) => {
	// Bell times depend on the visitor's clock, so they are filled in after the page loads.
	const [now, setNow] = useState<number | null>(null);

	useEffect(() => {
		setNow(Date.now());

		const timer = setInterval(() => setNow(Date.now()), 60_000);

		return () => clearInterval(timer);
	}, []);

	// The slot before the next bell is the Lobby being played right now.
	const slots =
		now === null ? [] : upcomingLobbies(now - LOBBY_SLOT_MS, RUN_THEMES.length);

	return (
		<section className="desk-panel">
			<h2 className="desk-head">
				<span>Theme rotation</span>
				<span>Every 30 min</span>
			</h2>

			<ol>
				{slots.map(({ bellMs, theme }) => {
					const config = RUN_THEME_CONFIG[theme];
					const { color } = THEME_STYLES[theme];

					const run = runs.find(
						(candidate) =>
							candidate.format === "LOBBY" &&
							candidate.startsAt.getTime() === bellMs,
					);

					const open = run && run.status !== "ENDED" ? run : undefined;

					const body = (
						<>
							<span
								aria-hidden="true"
								className="w-1 shrink-0 self-stretch"
								style={{ backgroundColor: color }}
							/>

							<span
								className={`w-[4.75rem] shrink-0 py-2.5 pl-2.5 font-mono text-xs font-semibold whitespace-nowrap tabular-nums ${open ? "text-ink" : "text-dim"}`}
							>
								{clockTime(new Date(bellMs))}
							</span>

							<span className="flex items-center px-2 text-sm">
								<ThemeIcon theme={theme} />
							</span>

							<span className="min-w-0 flex-1 py-2">
								<span className="block font-semibold" style={{ color }}>
									{config.label}
								</span>
								<span className="text-mute block text-[11px]">
									{open && open.theme !== theme
										? "Too few tokens match right now, so this Lobby plays on a Classic board."
										: config.facts.join(" · ")}
								</span>
							</span>

							{open ? (
								<span
									className={`flex items-center gap-1.5 p-2.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${STATUS_STYLES[open.status].className}`}
								>
									{open.status === "LIVE" ? (
										<span className="size-1.5 rounded-full bg-current" />
									) : null}
									{STATUS_STYLES[open.status].label}
								</span>
							) : null}
						</>
					);

					return (
						<li className="border-line border-b" key={bellMs}>
							{open ? (
								<Link
									className="bg-raised hover:bg-edge/60 flex items-stretch transition-colors"
									href={`/runs/${open.id}`}
								>
									{body}
								</Link>
							) : (
								<div className="flex items-stretch">{body}</div>
							)}
						</li>
					);
				})}
			</ol>

			<p className="text-mute px-3 py-2.5 text-[11px]">
				Every Lobby plays on a different kind of board. Times are your local
				time.
			</p>
		</section>
	);
};

const STEPS = [
	[
		`Draft ${RUN_RULES.squadSize} tokens`,
		`Stay under ${RUN_RULES.heatBudget} heat. Hotter tokens move more and cost more.`,
	],
	[
		"Name a Captain and a Short",
		"Captain scores double. Short scores in reverse.",
	],
	[
		"Watch the match live",
		"A Lobby lasts 30 minutes. Each minute, every token scores 10 points per 1% it beats the board average.",
	],
	["Make your two moves", "One Take Profit and one Swap per run."],
] as const;

const HowItWorks = () => (
	<section className="desk-panel">
		<h2 className="desk-head">
			<span>How a Run works</span>
			<Link className="text-accent hover:underline" href="/how-it-works">
				Full rules →
			</Link>
		</h2>

		<ol className="px-3 pt-1.5 pb-2.5">
			{STEPS.map(([title, detail], index) => (
				<li className="flex gap-2.5 py-1.5" key={title}>
					<span className="text-accent font-mono font-semibold">
						{String(index + 1).padStart(2, "0")}
					</span>

					<span>
						<span className="text-ink block font-semibold">{title}</span>
						<span className="text-dim block text-xs">{detail}</span>
					</span>
				</li>
			))}
		</ol>
	</section>
);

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

	const sprint = api.run.startSprint.useMutation({
		onSuccess: ({ runId }) => router.push(`/runs/${runId}`),
	});

	const duel = api.run.createDuel.useMutation({
		onSuccess: ({ runId }) => router.push(`/runs/${runId}`),
	});

	const tour = useWelcomeTour();

	const onchain = api.run.onchain.useQuery(undefined, { staleTime: 300_000 });
	// Sprints are paid on devnet while on-chain Runs are on (see startSprint).
	const sprintPaid = onchain.data?.available === true;

	const [stakeSol, setStakeSol] =
		useState<(typeof DUEL_STAKES_SOL)[number]>("0");

	const open = runs?.filter(({ status }) => status !== "ENDED") ?? [];
	const lobbies = open.filter(({ format }) => format === "LOBBY");
	const others = open.filter(({ format }) => format !== "LOBBY");
	const finished = runs?.filter(({ status }) => status === "ENDED") ?? [];

	return (
		<div className="text-ink grid gap-3 p-3 text-[13px] lg:grid-cols-[292px_minmax(0,1fr)]">
			{tour.open ? (
				<WelcomeTour
					busy={practice.isPending || sprint.isPending}
					onClose={tour.close}
					onSprint={() => {
						tour.close();
						sprint.mutate();
					}}
					onTimeMachine={() => {
						tour.close();
						practice.mutate();
					}}
					sprintPaid={sprintPaid}
				/>
			) : null}

			<aside className="order-2 flex flex-col gap-3 lg:order-1">
				<ThemeRotation runs={runs ?? []} />
				<HowItWorks />
			</aside>

			<div className="order-1 flex min-w-0 flex-col gap-3 lg:order-2">
				<header className="desk-panel flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
					<div className="min-w-0 flex-1">
						<p className="text-accent font-mono text-[10px] font-semibold tracking-[0.12em] uppercase">
							Fantasy league for the long tail
						</p>

						<h1 className="my-1 text-xl font-semibold tracking-tight md:text-2xl">
							Draft {RUN_RULES.squadSize} small Solana tokens. Outscore the
							room.
						</h1>

						<p className="text-dim max-w-2xl">
							Every token is scored against the rest of the board, so you win by
							picking better, not by the market going up.
						</p>

						<button
							className="text-accent mt-2 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase hover:underline"
							onClick={tour.show}
							type="button"
						>
							<span aria-hidden="true">?</span> How to play · 5 quick cards
						</button>
					</div>

					<div className="grid gap-2.5 sm:grid-cols-[1.2fr_1fr] lg:w-[560px] lg:shrink-0">
						<div className="border-accent bg-accent/10 relative flex flex-col border-2 p-3.5">
							<SprintCue paid={sprintPaid} />

							<p className="text-accent font-mono text-[10px] font-semibold tracking-widest uppercase">
								{sprintPaid
									? "Play live now · 0.01 devnet SOL"
									: "Play live now · free"}
							</p>
							<p className="mt-1 text-base font-bold">Sprint</p>
							<p className="text-dim mb-2.5 flex-1 text-xs">
								Bell in 2 minutes, then 10 minutes of live scoring.
							</p>

							<button
								className="desk-btn desk-btn-primary min-h-10 w-full disabled:cursor-wait"
								disabled={sprint.isPending}
								onClick={() => sprint.mutate()}
								type="button"
							>
								{sprint.isPending
									? "Opening a Sprint…"
									: "▶ Start or join a Sprint"}
							</button>

							{sprint.error ? (
								<p className="text-down mt-2 text-xs">{sprint.error.message}</p>
							) : null}
						</div>
						<div className="border-line bg-raised/60 flex flex-col border p-3">
							<p className="text-dim font-mono text-[10px] font-semibold tracking-widest uppercase">
								Practice · no wallet
							</p>
							<p className="mt-1 font-semibold">Time Machine</p>
							<p className="text-dim mb-2.5 flex-1 text-xs">
								Replay a hidden past hour in 60 seconds.
							</p>

							<button
								className="desk-btn w-full disabled:cursor-wait"
								disabled={practice.isPending}
								onClick={() => practice.mutate()}
								type="button"
							>
								{practice.isPending ? "Starting…" : "▶ Start the Time Machine"}
							</button>

							{practice.error ? (
								<p className="text-down mt-2 text-xs">
									{practice.error.message}
								</p>
							) : null}
						</div>
					</div>
				</header>

				<section className="desk-panel">
					<h2 className="desk-head">
						<span>Lobbies</span>
						<span>A new themed board every 30 minutes</span>
					</h2>

					{isLoading ? (
						<p className="text-dim px-4 py-10 text-center">
							Building today's boards from live market data…
						</p>
					) : isError ? (
						<div className="px-4 py-10 text-center">
							<p className="text-dim">Could not load runs.</p>
							<button
								className="desk-btn mt-3"
								onClick={() => refetch()}
								type="button"
							>
								Try again
							</button>
						</div>
					) : lobbies.length === 0 ? (
						<p className="text-dim px-4 py-10 text-center">
							No Lobby is open right now. The Time Machine is always available.
						</p>
					) : (
						<ul>
							{lobbies.map((run) => (
								<RunRow key={run.id} run={run} />
							))}
						</ul>
					)}
				</section>

				<section className="desk-panel">
					<h2 className="desk-head">
						<span>Also open</span>
						<span>Other formats</span>
					</h2>

					<ul>
						{others.map((run) => (
							<RunRow key={run.id} run={run} />
						))}

						<li className="border-line flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
							<span className="desk-tag text-dim">Duel · 1v1</span>

							<span className="min-w-48 flex-1">
								Challenge a friend by link. Same board, two squads.
								{onchain.data?.available ? (
									<span className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
										<span className="text-dim">Stake:</span>
										{DUEL_STAKES_SOL.map((stake) => (
											<button
												aria-pressed={stakeSol === stake}
												className={`desk-btn min-h-7 px-2 ${stakeSol === stake ? "border-accent text-accent" : "text-dim"}`}
												key={stake}
												onClick={() => setStakeSol(stake)}
												type="button"
											>
												{stake === "0" ? "Free" : `${stake} devnet SOL`}
											</button>
										))}
										{stakeSol !== "0" ? (
											<span className="text-mute block w-full text-[11px]">
												Devnet SOL is test money with no real value. Winner gets
												80% of the pot, paid by the traderun.fun program on
												Solana; 20% goes to the house.
											</span>
										) : null}
									</span>
								) : null}
								{duel.error ? (
									<span className="text-down block text-xs">
										{duel.error.message}
									</span>
								) : null}
							</span>

							<button
								className="desk-btn disabled:cursor-wait"
								disabled={duel.isPending}
								onClick={() =>
									isConnected
										? duel.mutate(stakeSol === "0" ? undefined : { stakeSol })
										: connect()
								}
								type="button"
							>
								{duel.isPending
									? "Creating duel…"
									: isConnected
										? "Challenge a friend to a Duel"
										: "Connect wallet to Duel"}
							</button>
						</li>
					</ul>
				</section>

				{finished.length > 0 ? (
					<section className="desk-panel">
						<h2 className="desk-head">
							<span>Just finished</span>
						</h2>

						<div className="overflow-x-auto">
							<table className="w-full min-w-[520px] text-left">
								<thead>
									<tr className="border-line border-b">
										{["Run", "Ended", "Players", "Board", ""].map(
											(heading, index) => (
												<th
													className={`desk-label px-3 py-2 ${index > 1 ? "text-right" : ""}`}
													key={heading}
													scope="col"
												>
													{heading}
												</th>
											),
										)}
									</tr>
								</thead>

								<tbody>
									{finished.map((run) => (
										<tr
											className="border-line border-b last:border-b-0"
											key={run.id}
										>
											<td className="px-3 py-2">
												<span className="flex items-center gap-2">
													<ThemeIcon theme={run.theme} />
													<span
														className="font-semibold"
														style={{ color: THEME_STYLES[run.theme].color }}
													>
														{run.format === "LOBBY"
															? RUN_THEME_CONFIG[run.theme].label
															: run.name}
													</span>
													<span className="text-mute">
														{RUN_FORMAT_CONFIG[run.format].label}
													</span>
												</span>
											</td>
											<td className="text-dim px-3 py-2 font-mono tabular-nums">
												{clockTime(run.endsAt)}
											</td>
											<td className="text-dim px-3 py-2 text-right font-mono tabular-nums">
												{run.players}
											</td>
											<td className="text-dim px-3 py-2 text-right font-mono tabular-nums">
												{run.tokenCount} tokens
											</td>
											<td className="px-3 py-2 text-right">
												<Link
													className="text-dim hover:text-accent font-mono text-[11px] tracking-wider uppercase"
													href={`/runs/${run.id}`}
												>
													See the result →
												</Link>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>
				) : null}
			</div>
		</div>
	);
};

export default RunsHome;
