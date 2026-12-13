"use client";

import { pickPointsAt, type TRunEvent } from "@coinclash/packages";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { api } from "~/trpc/react";
import {
	formatLabel,
	HeatChip,
	pointsColor,
	RoleTag,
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
}

const EVENT_STYLES: Record<
	TRunEvent["type"],
	{ label: string; className: string }
> = {
	PUMP: { label: "Pump", className: "bg-emerald-400/15 text-emerald-300" },
	DUMP: { label: "Dump", className: "bg-red-400/15 text-red-300" },
	RUGGED: { label: "Rugged", className: "bg-red-500 text-white" },
	LEAD: { label: "New leader", className: "bg-lime-400 text-zinc-950" },
	CLIMB: { label: "Climb", className: "bg-sky-400/15 text-sky-300" },
	TAKE_PROFIT: {
		label: "Take profit",
		className: "bg-amber-400/15 text-amber-300",
	},
	SWAP: { label: "Swap", className: "bg-fuchsia-400/15 text-fuchsia-300" },
};

const round1 = (value: number) => Math.round(value * 10) / 10;

const EndCountdown = ({ endsAt }: { endsAt: Date }) => {
	const { formattedTime } = useCountdown(endsAt);

	return <span className="tabular-nums">{formattedTime}</span>;
};

const LiveView = ({ board, live, status }: Props) => {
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
		? `I finished #${me.rank} of ${standings.length} in a trade.run ${formatLabel(board.format)} on ${signed(me.total)} points. Fantasy league for long-tail Solana tokens, data by @coingecko. @superteam`
		: "";

	return (
		<div className="space-y-6">
			<section className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<div className="flex items-center gap-3">
						<span
							className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold uppercase ${
								replaying
									? "bg-sky-400/15 text-sky-300"
									: status === "LIVE"
										? "bg-lime-400/10 text-lime-400"
										: "bg-zinc-800 text-zinc-300"
							}`}
						>
							{status === "LIVE" || replaying ? (
								<span className="size-1.5 animate-pulse rounded-full bg-current" />
							) : null}
							{replaying ? "Replaying" : status === "LIVE" ? "Live" : "Final"}
						</span>

						<span className="text-sm text-zinc-400">
							Minute{" "}
							<span className="font-semibold text-zinc-100 tabular-nums">
								{Math.round(tick * minutesPerTick)}
							</span>{" "}
							of {Math.round(live.totalTicks * minutesPerTick)}
						</span>
					</div>

					<div className="flex items-center gap-6 text-sm">
						<span className="text-zinc-400">
							Board average{" "}
							<span
								className={`font-semibold tabular-nums ${pointsColor(live.boardAvg[tick] ?? 0)}`}
							>
								{signed(live.boardAvg[tick] ?? 0)}%
							</span>
						</span>

						{status === "LIVE" ? (
							<span className="text-zinc-400">
								Ends in{" "}
								<span className="font-semibold text-zinc-100">
									<EndCountdown endsAt={live.endsAt} />
								</span>
							</span>
						) : null}

						{isPractice ? (
							<button
								className="cursor-pointer rounded-md border border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-lime-400 hover:text-lime-400"
								onClick={() => setReplayTick(replaying ? live.totalTicks : 0)}
								type="button"
							>
								{replaying ? "Skip to the end" : "Replay"}
							</button>
						) : null}
					</div>
				</div>

				<div
					aria-label="Run progress"
					aria-valuemax={live.totalTicks}
					aria-valuemin={0}
					aria-valuenow={tick}
					className="mt-4 h-1.5 overflow-hidden rounded-full bg-zinc-800"
					role="progressbar"
				>
					<div
						className="h-full rounded-full bg-lime-400 transition-[width] duration-700"
						style={{ width: `${(tick / Math.max(1, live.totalTicks)) * 100}%` }}
					/>
				</div>

				{isPractice && !replaying ? (
					<p className="mt-3 text-xs text-zinc-500">
						You replayed{" "}
						{live.startsAt.toLocaleString([], {
							dateStyle: "medium",
							timeStyle: "short",
						})}
						. Same tokens, real prices from that hour.
					</p>
				) : null}

				{status === "ENDED" && !replaying && me ? (
					<div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-lime-400/30 bg-lime-400/5 p-4">
						<p className="text-sm text-zinc-200">
							You finished{" "}
							<span className="text-lg font-bold text-lime-400">
								#{me.rank}
							</span>{" "}
							of {standings.length} on{" "}
							<span
								className={`font-bold tabular-nums ${pointsColor(me.total)}`}
							>
								{signed(me.total)}
							</span>{" "}
							points.
						</p>

						<div className="flex gap-3">
							<a
								className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-200 hover:border-lime-400 hover:text-lime-400"
								href={`https://x.com/intent/post?text=${encodeURIComponent(shareText)}`}
								rel="noreferrer"
								target="_blank"
							>
								Share on X
							</a>

							<Link
								className="rounded-lg bg-lime-400 px-4 py-2 text-sm font-semibold text-black hover:bg-lime-300"
								href="/runs"
							>
								Play another
							</Link>
						</div>
					</div>
				) : null}
			</section>

			<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
				<section className="rounded-xl border border-zinc-800 bg-zinc-900/30">
					<h2 className="border-b border-zinc-800 px-5 py-4 text-sm font-semibold">
						Leaderboard
					</h2>

					<ol>
						{standings.map(({ entry, total, rank, moved }) => (
							<li
								className={`border-b border-zinc-800/60 last:border-b-0 ${entry.isMe ? "bg-lime-400/5" : ""}`}
								key={entry.id}
							>
								<button
									aria-expanded={openEntry === entry.id}
									className="flex w-full cursor-pointer items-center gap-3 px-5 py-3 text-left"
									onClick={() =>
										setOpenEntry(openEntry === entry.id ? null : entry.id)
									}
									type="button"
								>
									<span className="w-7 text-sm font-bold text-zinc-400 tabular-nums">
										{rank}
									</span>

									<span
										className={`w-8 text-xs tabular-nums ${
											moved > 0
												? "text-lime-400"
												: moved < 0
													? "text-red-400"
													: "text-zinc-600"
										}`}
									>
										{moved > 0 ? `▲${moved}` : moved < 0 ? `▼${-moved}` : "–"}
									</span>

									<span className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-100">
										{entry.name}
										{entry.isMe ? (
											<span className="ml-2 rounded bg-lime-400 px-1.5 py-0.5 text-[10px] font-bold text-zinc-950">
												YOU
											</span>
										) : entry.isBot ? (
											<span className="ml-2 rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400">
												BOT
											</span>
										) : null}
									</span>

									<span
										className={`text-sm font-semibold tabular-nums ${pointsColor(total)}`}
									>
										{signed(total)}
									</span>
								</button>

								{openEntry === entry.id ? (
									<ul className="flex flex-wrap gap-2 px-5 pb-4">
										{entry.picks.map((pick) => {
											const token = tokenById.get(pick.runTokenId);

											return token ? (
												<li
													className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-950/50 px-2 py-1 text-xs"
													key={pick.id}
												>
													<span className="font-medium text-zinc-200">
														{token.symbol}
													</span>
													<RoleTag role={pick.role} />
													<span
														className={`tabular-nums ${pointsColor(pointsOf(pick))}`}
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

				<div className="space-y-6">
					{me ? (
						<section className="rounded-xl border border-zinc-800 bg-zinc-900/30">
							<div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
								<h2 className="text-sm font-semibold">Your squad</h2>

								<span
									className={`text-lg font-bold tabular-nums ${pointsColor(me.total)}`}
								>
									{signed(me.total)}
								</span>
							</div>

							<ul className="divide-y divide-zinc-800/60">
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
										<li className="px-5 py-3" key={pick.id}>
											<div className="flex items-center gap-3">
												<TokenAvatar token={token} />

												<div className="min-w-0 flex-1">
													<p className="flex items-center gap-2 text-sm font-medium text-zinc-100">
														<span className="truncate">{token.symbol}</span>
														<RoleTag role={pick.role} />
													</p>
													<p className="text-xs text-zinc-500">{note}</p>
												</div>

												<span
													className={`text-sm font-semibold tabular-nums ${pointsColor(pointsOf(pick))}`}
												>
													{signed(pointsOf(pick))}
												</span>
											</div>

											{canMove && active ? (
												<div className="mt-2 flex flex-wrap items-center gap-2 pl-11">
													{usedTakeProfit ? null : (
														<button
															className="cursor-pointer rounded-md border border-amber-400/40 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-400/10 disabled:opacity-50"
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
																className="h-7 max-w-44 cursor-pointer rounded-md border border-zinc-700 bg-zinc-950 px-2 text-xs text-zinc-200"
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
																className="cursor-pointer text-xs text-zinc-500 hover:text-zinc-300"
																onClick={() => setSwapping(null)}
																type="button"
															>
																Cancel
															</button>
														</>
													) : (
														<button
															className="cursor-pointer rounded-md border border-fuchsia-400/40 px-2.5 py-1 text-xs font-semibold text-fuchsia-300 hover:bg-fuchsia-400/10"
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

							{canMove ? (
								<p className="border-t border-zinc-800 px-5 py-3 text-xs text-zinc-500">
									{(takeProfit.error?.message ?? swap.error?.message) ? (
										<span className="text-red-400">
											{takeProfit.error?.message ?? swap.error?.message}
										</span>
									) : (
										<>
											One Take Profit and one Swap per run
											{usedTakeProfit && usedSwap
												? ": both used."
												: ". A move lands at the end of the current minute."}
										</>
									)}
								</p>
							) : null}
						</section>
					) : null}

					<section className="rounded-xl border border-zinc-800 bg-zinc-900/30">
						<h2 className="border-b border-zinc-800 px-5 py-4 text-sm font-semibold">
							Match centre
						</h2>

						{events.length === 0 ? (
							<p className="px-5 py-8 text-center text-sm text-zinc-500">
								Quiet so far. Pumps, dumps, rugs and lead changes show up here.
							</p>
						) : (
							<ol className="max-h-80 divide-y divide-zinc-800/60 overflow-y-auto">
								{events.map((event, index) => {
									const style = EVENT_STYLES[event.type];

									return (
										<li
											className="flex items-center gap-3 px-5 py-2.5 text-sm"
											// biome-ignore lint/suspicious/noArrayIndexKey: events have no id and the list only grows
											key={`${event.tick}-${event.type}-${index}`}
										>
											<span className="w-9 shrink-0 text-xs text-zinc-500 tabular-nums">
												{Math.round(event.tick * minutesPerTick)}′
											</span>

											<span
												className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${style.className}`}
											>
												{style.label}
											</span>

											<span className="min-w-0 truncate text-zinc-200">
												{describe(event)}
											</span>
										</li>
									);
								})}
							</ol>
						)}
					</section>
				</div>
			</div>

			<section className="rounded-xl border border-zinc-800 bg-zinc-900/30">
				<h2 className="border-b border-zinc-800 px-5 py-4 text-sm font-semibold">
					The board since the bell
				</h2>

				<ul className="grid gap-x-8 gap-y-1 p-5 md:grid-cols-2">
					{boardNow.map(({ token, pct, rugged }) => (
						<li className="flex items-center gap-3 py-1.5" key={token.id}>
							<TokenAvatar size={24} token={token} />

							<span className="w-24 truncate text-sm font-medium text-zinc-200">
								{token.symbol}
							</span>

							<HeatChip heat={token.heat} />

							<span className="relative h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
								<span
									className={`absolute inset-y-0 left-0 rounded-full ${pct >= 0 ? "bg-emerald-400" : "bg-red-400"}`}
									style={{ width: `${(Math.abs(pct) / biggestMove) * 100}%` }}
								/>
							</span>

							<span
								className={`w-20 text-right text-sm tabular-nums ${rugged ? "font-bold text-red-400" : pointsColor(pct)}`}
							>
								{rugged ? "RUGGED" : `${signed(pct)}%`}
							</span>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
};

export default LiveView;
