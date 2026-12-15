"use client";

import { pickPointsAt, type TRunEvent } from "@coinclash/packages";
import Link from "next/link";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import CoinGeckoCredit from "~/app/_components/CoinGeckoCredit";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { solLabel } from "~/onchain/seal";
import { api } from "~/trpc/react";
import {
	formatLabel,
	pointsColor,
	RoleTag,
	Stat,
	signed,
	type TBoardToken,
	type TLiveEntry,
	type TLiveState,
	TokenAvatar,
	type TRunBoard,
} from "./runUi";

interface Props {
	board: TRunBoard;
	live: TLiveState;
	status: "LIVE" | "ENDED";
	/** Shown under "You finished #x": claim a prize or refund, or where to win one. */
	claim?: ReactNode;
}

const EVENT_STYLES: Record<
	TRunEvent["type"],
	{ label: string; className: string }
> = {
	PUMP: { label: "Pump", className: "text-up" },
	DUMP: { label: "Dump", className: "text-down" },
	RUGGED: { label: "Rugged", className: "text-[#ff3b3b]" },
	LEAD: { label: "New leader", className: "text-accent" },
	CLIMB: { label: "Climb", className: "text-[#4cc3ff]" },
	TAKE_PROFIT: { label: "Take profit", className: "text-warn" },
	SWAP: { label: "Swap", className: "text-short" },
};

const round1 = (value: number) => Math.round(value * 10) / 10;

const EndCountdown = ({ endsAt }: { endsAt: Date }) => {
	const { formattedTime } = useCountdown(endsAt);

	return <span className="tabular-nums">{formattedTime}</span>;
};

/**
 * Counts down to the end of the current minute, when the next scores land, and
 * asks for them right away instead of waiting for the next poll.
 */
const NextScores = ({ at, onDue }: { at: number; onDue: () => void }) => {
	const [left, setLeft] = useState(() => Math.max(0, at - Date.now()));

	useEffect(() => {
		let fired = false;

		const update = () => {
			const remaining = Math.max(0, at - Date.now());
			setLeft(remaining);

			if (!fired && remaining === 0) {
				fired = true;
				onDue();
			}
		};

		update();
		const timer = setInterval(update, 1000);

		return () => clearInterval(timer);
	}, [at, onDue]);

	const seconds = Math.ceil(left / 1000);

	return left > 0 ? (
		<span className="tabular-nums">
			{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
		</span>
	) : (
		<span className="text-dim animate-pulse text-sm">updating…</span>
	);
};

const LiveView = ({ board, live, status, claim }: Props) => {
	const utils = api.useUtils();

	const isPractice = board.format === "PRACTICE";

	// The Time Machine plays the whole hour back, one tick a second.
	const [replayTick, setReplayTick] = useState(
		isPractice ? 0 : live.totalTicks,
	);
	const [openEntry, setOpenEntry] = useState<string | null>(null);
	const [swapping, setSwapping] = useState<string | null>(null);

	const replaying = isPractice && replayTick < live.totalTicks;

	useEffect(() => {
		if (!replaying) return;

		const timer = setInterval(
			() => setReplayTick((tick) => Math.min(live.totalTicks, tick + 1)),
			1000,
		);

		return () => clearInterval(timer);
	}, [replaying, live.totalTicks]);

	const tick = isPractice ? Math.min(replayTick, live.tick) : live.tick;

	const tokenById = useMemo(
		() => new Map(board.tokens.map((token) => [token.id, token])),
		[board.tokens],
	);

	const timelineById = useMemo(
		() => new Map(live.tokens.map((token) => [token.id, token])),
		[live.tokens],
	);

	const entryById = useMemo(
		() => new Map(live.entries.map((entry) => [entry.id, entry])),
		[live.entries],
	);

	/** Standings at the tick being shown. */
	const standings = useMemo(() => {
		const totalAt = (entry: TLiveEntry, at: number) =>
			entry.totals?.[at] ?? entry.total;

		const rankBy = (at: number) => {
			const sorted = [...live.entries].sort(
				(a, b) => totalAt(b, at) - totalAt(a, at),
			);

			return new Map(sorted.map((entry, index) => [entry.id, index + 1]));
		};

		const now = rankBy(tick);
		const before = rankBy(Math.max(0, tick - 1));

		return [...live.entries]
			.map((entry) => ({
				entry,
				total: totalAt(entry, tick),
				rank: now.get(entry.id) ?? 0,
				moved: (before.get(entry.id) ?? 0) - (now.get(entry.id) ?? 0),
			}))
			.sort((a, b) => a.rank - b.rank);
	}, [live.entries, tick]);

	const pointsOf = (pick: TLiveEntry["picks"][number]) =>
		tick === live.tick
			? pick.points
			: round1(
					pickPointsAt(
						pick,
						timelineById.get(pick.runTokenId),
						live.boardAvg,
						tick,
					),
				);

	const me = standings.find(({ entry }) => entry.isMe);
	const ended = status === "ENDED" && !replaying;
	const staked = Boolean(board.onchain?.staked);
	const myPrize = ended ? (me?.entry.prizeLamports ?? null) : null;
	// A free Run's winner is #1; a paid Run's winners are whoever got a prize.
	const iWon = Boolean(myPrize) || (ended && !staked && me?.rank === 1);

	const boardNow = useMemo(
		() =>
			live.tokens
				.map((token) => ({
					token: tokenById.get(token.id),
					pct: token.pct[tick] ?? 0,
					rugged: token.ruggedAt !== null && token.ruggedAt <= tick,
				}))
				.filter(
					(row): row is { token: TBoardToken; pct: number; rugged: boolean } =>
						row.token !== undefined,
				)
				.sort((a, b) => b.pct - a.pct),
		[live.tokens, tokenById, tick],
	);

	const biggestMove = Math.max(1, ...boardNow.map(({ pct }) => Math.abs(pct)));

	const events = live.events.filter((event) => event.tick <= tick).slice(0, 40);

	const takeProfit = api.run.takeProfit.useMutation({
		onSuccess: () => utils.run.state.invalidate({ runId: board.id }),
	});

	const swap = api.run.swap.useMutation({
		onSuccess: async () => {
			setSwapping(null);
			await utils.run.state.invalidate({ runId: board.id });
		},
	});

	const myPicks = me?.entry.picks ?? [];

	const canMove = status === "LIVE" && !isPractice && me !== undefined;
	const usedTakeProfit = myPicks.some(
		(pick) => pick.endReason === "TAKE_PROFIT",
	);
	const usedSwap = myPicks.some((pick) => pick.fromTick !== null);

	const squadHeat = myPicks
		.filter((pick) => pick.endReason !== "SWAPPED_OUT")
		.reduce(
			(sum, pick) => sum + (tokenById.get(pick.runTokenId)?.heat ?? 0),
			0,
		);

	const describe = (event: TRunEvent) => {
		const symbol =
			"tokenId" in event ? tokenById.get(event.tokenId)?.symbol : "";
		const name = "entryId" in event ? entryById.get(event.entryId)?.name : "";

		switch (event.type) {
			case "PUMP":
			case "DUMP":
				return `${symbol} ${signed(event.movePct)}% in one tick`;
			case "RUGGED":
				return `${symbol} fell 50% from the bell and stops scoring`;
			case "LEAD":
				return `${name} takes the lead on ${signed(event.points)}`;
			case "CLIMB":
				return `${name} jumps from #${event.from} to #${event.to}`;
			case "TAKE_PROFIT":
				return `${name} locks in ${symbol}`;
			case "SWAP":
				return `${name} brings in ${symbol}`;
		}
	};

	const minutesPerTick = live.tickSeconds / 60;

	const shareText = me
		? `I finished #${me.rank} of ${standings.length} in a traderun.fun ${formatLabel(board.format)} on ${signed(me.total)} points. Fantasy league for long-tail Solana tokens, data by @coingecko_api. @superteam`
		: "";

	const minuteNow = Math.round(tick * minutesPerTick);

	// The end of the minute being played now, plus the 15 seconds the server
	// waits for CoinGecko to publish it (DATA_LAG_SECONDS in run.service).
	const nextScoresAt =
		live.startsAt.getTime() +
		(live.tick + 1) * live.tickSeconds * 1000 +
		15_000;
	const showNextScores =
		status === "LIVE" && !isPractice && live.tick < live.totalTicks;
	const refreshScores = useCallback(
		() => void utils.run.state.invalidate(),
		[utils],
	);
	const boardAvgNow = live.boardAvg[tick] ?? 0;
	const biggestTotal = Math.max(
		1,
		...standings.map(({ total }) => Math.abs(total)),
	);

	return (
		<div className="space-y-3">
			<section className="desk-panel">
				<div className="flex flex-wrap items-stretch [&>div:first-child]:border-l-0">
					<Stat label="Status">
						<span
							className={`flex items-center gap-1.5 ${
								replaying
									? "text-[#4cc3ff]"
									: status === "LIVE"
										? "text-accent"
										: "text-dim"
							}`}
						>
							{status === "LIVE" || replaying ? (
								<span className="size-1.5 animate-pulse rounded-full bg-current" />
							) : null}
							{replaying ? "Replaying" : status === "LIVE" ? "Live" : "Final"}
						</span>
					</Stat>

					<Stat label="Minute">
						{minuteNow}
						<span className="text-mute">
							{" "}
							/ {Math.round(live.totalTicks * minutesPerTick)}
						</span>
					</Stat>

					<Stat label="Board average">
						<span className={pointsColor(boardAvgNow)}>
							{signed(boardAvgNow)}%
						</span>
					</Stat>

					{showNextScores ? (
						<Stat label="Next scores in">
							<NextScores at={nextScoresAt} onDue={refreshScores} />
						</Stat>
					) : null}

					{status === "LIVE" ? (
						<Stat label="Ends in">
							<EndCountdown endsAt={live.endsAt} />
						</Stat>
					) : null}

					{me ? (
						<Stat label="You">
							#{me.rank}{" "}
							<span className={pointsColor(me.total)}>{signed(me.total)}</span>
						</Stat>
					) : null}

					{showNextScores && live.tick === 0 ? (
						<p className="border-line bg-accent/5 text-dim w-full border-t px-4 py-2.5 text-xs leading-relaxed">
							<span className="text-accent font-semibold">
								The bell just rang.
							</span>{" "}
							Every token starts at 0% because points count from its price at
							the bell. The first minute&apos;s moves land when the countdown
							above reaches zero, then the scores update every minute.
						</p>
					) : null}

					{isPractice ? (
						<div className="border-line ml-auto flex items-center border-l px-3">
							<button
								className="desk-btn"
								onClick={() => setReplayTick(replaying ? live.totalTicks : 0)}
								type="button"
							>
								{replaying ? "Skip to the end" : "Replay"}
							</button>
						</div>
					) : null}
				</div>

				<div
					aria-label="Run progress"
					aria-valuemax={live.totalTicks}
					aria-valuemin={0}
					aria-valuenow={tick}
					className="bg-line h-1"
					role="progressbar"
				>
					<div
						className="bg-accent h-full transition-[width] duration-700"
						style={{ width: `${(tick / Math.max(1, live.totalTicks)) * 100}%` }}
					/>
				</div>

				{isPractice && !replaying ? (
					<p className="text-dim border-line border-t px-3 py-2 text-xs">
						You replayed{" "}
						{live.startsAt.toLocaleString([], {
							dateStyle: "medium",
							timeStyle: "short",
						})}
						. Same tokens, real prices from that hour.
					</p>
				) : null}

				{ended && me ? (
					<div
						className={`border-accent flex flex-wrap items-center justify-between gap-3 border-t-2 px-4 py-4 ${iWon ? "bg-accent/10" : "bg-accent/5"}`}
					>
						{myPrize ? (
							<p className="text-accent basis-full text-2xl font-bold tracking-tight sm:text-3xl">
								🏆 You won {solLabel(myPrize)} devnet SOL
							</p>
						) : iWon ? (
							<p className="text-accent basis-full text-2xl font-bold tracking-tight sm:text-3xl">
								🏆 You won this Run
							</p>
						) : null}

						<p className="text-ink text-sm">
							You finished{" "}
							<span className="text-accent font-mono text-lg font-bold">
								#{me.rank}
							</span>{" "}
							of {standings.length} on{" "}
							<span
								className={`font-mono font-bold tabular-nums ${pointsColor(me.total)}`}
							>
								{signed(me.total)}
							</span>{" "}
							points.
						</p>

						<div className="flex gap-2">
							<a
								className="desk-btn"
								href={`https://x.com/intent/post?text=${encodeURIComponent(shareText)}`}
								rel="noreferrer"
								target="_blank"
							>
								Share on X
							</a>

							<Link className="desk-btn desk-btn-primary" href="/runs">
								Play another
							</Link>
						</div>

						{claim ? (
							<div
								className={`basis-full ${myPrize ? "border-accent/40 border-t pt-3" : ""}`}
							>
								{claim}
							</div>
						) : null}
					</div>
				) : null}
			</section>

			<div className="grid items-start gap-3 lg:grid-cols-2 xl:grid-cols-[400px_minmax(0,1fr)_360px]">
				<section className="desk-panel">
					<h2 className="desk-head">
						<span>Leaderboard</span>
						<span>{standings.length} squads</span>
					</h2>

					<ol>
						{standings.map(({ entry, total, rank, moved }) => (
							<li
								className={`border-line border-b last:border-b-0 ${entry.isMe ? "bg-accent/5 shadow-[inset_3px_0_var(--color-accent)]" : ""}`}
								key={entry.id}
							>
								<button
									aria-expanded={openEntry === entry.id}
									className="hover:bg-raised flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left"
									onClick={() =>
										setOpenEntry(openEntry === entry.id ? null : entry.id)
									}
									type="button"
								>
									<span className="text-dim w-6 font-mono font-semibold tabular-nums">
										{String(rank).padStart(2, "0")}
									</span>

									<span
										className={`w-7 font-mono text-[11px] tabular-nums ${
											moved > 0
												? "text-up"
												: moved < 0
													? "text-down"
													: "text-mute"
										}`}
									>
										{moved > 0 ? `▲${moved}` : moved < 0 ? `▼${-moved}` : "–"}
									</span>

									<span className="flex min-w-0 flex-1 flex-col">
										<span
											className={`text-ink flex min-w-0 items-center ${entry.isMe ? "font-bold" : "font-medium"}`}
										>
											<span className="truncate">{entry.name}</span>
											{entry.isMe ? (
												<span className="desk-tag border-accent bg-accent ml-2 shrink-0 text-[#0a0d05]">
													You
												</span>
											) : entry.isBot ? (
												<span className="desk-tag text-mute ml-2 shrink-0">
													Bot
												</span>
											) : null}
										</span>
										{ended && entry.prizeLamports ? (
											<span className="text-accent font-mono text-[11px] font-semibold">
												🏆 Won {solLabel(entry.prizeLamports)} devnet SOL
											</span>
										) : ended && !staked && rank === 1 ? (
											<span className="text-accent font-mono text-[11px] font-semibold">
												🏆 Winner
											</span>
										) : null}
									</span>

									<span
										aria-hidden="true"
										className="hidden h-2 w-20 shrink-0 sm:flex"
									>
										<span className="flex w-1/2 justify-end">
											{total < 0 ? (
												<span
													className="bg-down/70"
													style={{
														width: `${(Math.abs(total) / biggestTotal) * 100}%`,
													}}
												/>
											) : null}
										</span>
										<span className="flex w-1/2">
											{total > 0 ? (
												<span
													className="bg-up/70"
													style={{
														width: `${(total / biggestTotal) * 100}%`,
													}}
												/>
											) : null}
										</span>
									</span>

									<span
										className={`w-14 text-right font-mono font-semibold tabular-nums ${pointsColor(total)}`}
									>
										{signed(total)}
									</span>
								</button>

								{openEntry === entry.id ? (
									<ul className="flex flex-wrap gap-1.5 px-3 pb-3">
										{entry.picks.map((pick) => {
											const token = tokenById.get(pick.runTokenId);

											return token ? (
												<li
													className="border-line bg-page flex items-center gap-2 border px-2 py-1 text-xs"
													key={pick.id}
												>
													<span className="text-ink font-mono font-semibold">
														{token.symbol}
													</span>
													<RoleTag role={pick.role} />
													<span
														className={`font-mono tabular-nums ${pointsColor(pointsOf(pick))}`}
													>
														{signed(pointsOf(pick))}
													</span>
												</li>
											) : null;
										})}
									</ul>
								) : null}
							</li>
						))}
					</ol>
				</section>

				<div className="space-y-3">
					{me ? (
						<section className="desk-panel">
							<h2 className="desk-head">
								<span>Your squad</span>
								<span>One Take Profit and one Swap per run</span>
							</h2>

							<ul>
								{myPicks.map((pick) => {
									const token = tokenById.get(pick.runTokenId);

									if (!token) return null;

									const timeline = timelineById.get(pick.runTokenId);

									const rugged =
										timeline?.ruggedAt != null && timeline.ruggedAt <= tick;

									const waiting =
										pick.fromTick !== null && pick.fromTick > tick;
									const frozen = pick.toTick !== null && pick.toTick <= tick;
									const active = pick.toTick === null && !rugged;

									const note = rugged
										? "Rugged"
										: pick.endReason === "SWAPPED_OUT"
											? frozen
												? "Swapped out"
												: "Swapping out at the next tick"
											: pick.endReason === "TAKE_PROFIT"
												? frozen
													? "Profit locked"
													: "Locking at the next tick"
												: waiting
													? "Arriving at the next tick"
													: `${signed(timeline?.pct[tick] ?? 0)}% since the bell`;

									const roomForSwap = board.heatBudget - squadHeat + token.heat;

									const options = board.tokens.filter(
										(candidate) =>
											candidate.heat <= roomForSwap &&
											!myPicks.some((mine) => mine.runTokenId === candidate.id),
									);

									return (
										<li
											className="border-line flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b px-3 py-2"
											key={pick.id}
										>
											<TokenAvatar token={token} />

											<div className="min-w-0 flex-1">
												<p className="flex flex-wrap items-center gap-2">
													<span className="text-ink font-mono font-semibold">
														{token.symbol}
													</span>
													<span className="text-mute font-mono text-[11px]">
														{token.heat} heat
													</span>
													<RoleTag role={pick.role} />
												</p>
												<p className="text-dim text-xs">{note}</p>
											</div>

											<span
												className={`w-16 text-right font-mono text-base font-semibold tabular-nums ${pointsColor(pointsOf(pick))}`}
											>
												{signed(pointsOf(pick))}
											</span>

											{canMove && active ? (
												<div className="flex flex-wrap items-center justify-end gap-1.5 sm:w-52">
													{usedTakeProfit ? null : (
														<button
															className="desk-btn border-warn/50 text-warn hover:border-warn hover:text-warn min-h-7 px-2"
															disabled={takeProfit.isPending}
															onClick={() =>
																takeProfit.mutate({
																	runId: board.id,
																	pickId: pick.id,
																})
															}
															type="button"
														>
															Take profit
														</button>
													)}

													{usedSwap ? null : swapping === pick.id ? (
														<>
															<select
																aria-label={`Swap ${token.symbol} for`}
																className="border-edge bg-page text-ink h-7 max-w-36 cursor-pointer border px-2 font-mono text-xs"
																defaultValue=""
																disabled={swap.isPending}
																onChange={(event) =>
																	event.target.value &&
																	swap.mutate({
																		runId: board.id,
																		pickId: pick.id,
																		runTokenId: event.target.value,
																	})
																}
															>
																<option disabled value="">
																	Bring in…
																</option>
																{options.map((candidate) => (
																	<option
																		key={candidate.id}
																		value={candidate.id}
																	>
																		{candidate.symbol} ({candidate.heat} heat)
																	</option>
																))}
															</select>

															<button
																className="text-dim hover:text-ink cursor-pointer text-xs"
																onClick={() => setSwapping(null)}
																type="button"
															>
																Cancel
															</button>
														</>
													) : (
														<button
															className="desk-btn border-short/50 text-short hover:border-short hover:text-short min-h-7 px-2"
															onClick={() => setSwapping(pick.id)}
															type="button"
														>
															Swap
														</button>
													)}
												</div>
											) : null}
										</li>
									);
								})}
							</ul>

							<div className="flex items-center justify-between gap-3 px-3 py-2">
								<p className="text-dim text-xs">
									{(takeProfit.error?.message ?? swap.error?.message) ? (
										<span className="text-down">
											{takeProfit.error?.message ?? swap.error?.message}
										</span>
									) : canMove ? (
										usedTakeProfit && usedSwap ? (
											"Both moves used."
										) : (
											"Take profit freezes a token's points. A move lands at the end of the current minute."
										)
									) : (
										"Squad total"
									)}
								</p>

								<span
									className={`font-mono text-lg font-bold tabular-nums ${pointsColor(me.total)}`}
								>
									{signed(me.total)}
								</span>
							</div>
						</section>
					) : null}

					<section className="desk-panel">
						<h2 className="desk-head">
							<span>Board performance</span>
							<span>
								Move since the bell · the white line is the board average
							</span>
						</h2>

						<ul className="grid gap-x-6 px-3 py-2.5 md:grid-cols-2">
							{boardNow.map(({ token, pct, rugged }) => {
								const mine = myPicks.some(
									(pick) =>
										pick.runTokenId === token.id &&
										pick.endReason !== "SWAPPED_OUT",
								);

								return (
									<li className="flex h-6 items-center gap-2" key={token.id}>
										<span
											className={`w-16 truncate font-mono font-semibold ${mine ? "text-accent" : "text-ink"}`}
											title={mine ? "In your squad" : undefined}
										>
											{token.symbol}
										</span>

										<span
											aria-hidden="true"
											className="bg-raised relative h-2.5 flex-1"
										>
											<span
												className={`absolute inset-y-0 ${pct < 0 ? "bg-down/75 right-1/2" : "bg-up/75 left-1/2"}`}
												style={{
													width: `${(Math.abs(pct) / biggestMove) * 50}%`,
												}}
											/>
											<span
												className="absolute -inset-y-0.5 w-px bg-white"
												style={{
													left: `${50 + (Math.max(-biggestMove, Math.min(biggestMove, boardAvgNow)) / biggestMove) * 50}%`,
												}}
											/>
										</span>

										<span
											className={`w-16 text-right font-mono tabular-nums ${rugged ? "text-down font-bold" : pointsColor(pct)}`}
										>
											{rugged ? "RUGGED" : `${signed(pct)}%`}
										</span>
									</li>
								);
							})}
						</ul>

						<p className="border-line text-mute border-t px-3 py-1.5 text-[11px]">
							<CoinGeckoCredit prefix="On-chain price data powered by" />
						</p>
					</section>
				</div>

				<section className="desk-panel lg:col-span-2 xl:col-span-1">
					<h2 className="desk-head">
						<span>Match centre</span>
						{status === "LIVE" || replaying ? (
							<span className="text-accent flex items-center gap-1.5">
								<span className="size-1.5 rounded-full bg-current" />
								{replaying ? "Replaying" : "Live"}
							</span>
						) : null}
					</h2>

					{events.length === 0 ? (
						<p className="text-dim px-3 py-8 text-center">
							Quiet so far. Pumps, dumps, rugs and lead changes show up here.
						</p>
					) : (
						<ol className="max-h-[34rem] overflow-y-auto">
							{events.map((event, index) => {
								const style = EVENT_STYLES[event.type];

								return (
									<li
										className="border-line flex gap-2.5 border-b px-3 py-2 last:border-b-0"
										// biome-ignore lint/suspicious/noArrayIndexKey: events have no id and the list only grows
										key={`${event.tick}-${event.type}-${index}`}
									>
										<span className="text-mute w-9 shrink-0 font-mono tabular-nums">
											{String(Math.round(event.tick * minutesPerTick)).padStart(
												2,
												"0",
											)}
											′
										</span>

										<span className="min-w-0">
											<span
												className={`block font-mono text-[10px] font-bold tracking-widest uppercase ${style.className}`}
											>
												{style.label}
											</span>
											<span className="text-ink">{describe(event)}</span>
										</span>
									</li>
								);
							})}
						</ol>
					)}
				</section>
			</div>
		</div>
	);
};

export default LiveView;
