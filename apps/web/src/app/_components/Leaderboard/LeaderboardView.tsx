"use client";

import type { TLeaderboardPeriod } from "@coinclash/packages";
import Link from "next/link";
import { useState } from "react";
import { solLabel } from "~/onchain/seal";
import { api, type RouterOutputs } from "~/trpc/react";
import { pointsColor, Stat, signed } from "../Runs/runUi";

type TPlayer = RouterOutputs["run"]["leaderboard"]["players"][number];

const PERIODS: { value: TLeaderboardPeriod; label: string }[] = [
	{ value: "DAY", label: "24 hours" },
	{ value: "WEEK", label: "7 days" },
	{ value: "ALL", label: "All time" },
];

const SORTS = {
	POINTS: { label: "Points" },
	WON: { label: "devnet SOL won" },
} as const;

type TSort = keyof typeof SORTS;

const TAB =
	"cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider uppercase transition-colors";

const tabClass = (active: boolean) =>
	`${TAB} ${active ? "border-accent bg-accent text-[#0a0d05]" : "border-edge text-dim hover:border-accent hover:text-accent"}`;

const sortPlayers = (players: TPlayer[], sort: TSort) =>
	sort === "POINTS"
		? players
		: [...players].sort(
				(a, b) =>
					Number(b.wonLamports) - Number(a.wonLamports) || b.points - a.points,
			);

const ordinal = (rank: number) => {
	const tens = rank % 100;
	if (tens >= 11 && tens <= 13) return `${rank}th`;

	return `${rank}${["th", "st", "nd", "rd"][rank % 10] ?? "th"}`;
};

const PODIUM_STYLES = [
	{ label: "01", ring: "border-accent", text: "text-accent", lift: "md:-mt-4" },
	{ label: "02", ring: "border-ink/60", text: "text-ink", lift: "" },
	{ label: "03", ring: "border-warn/70", text: "text-warn", lift: "" },
] as const;

/** The figure a player is ranked by, in the current sort. */
const Headline = ({ player, sort }: { player: TPlayer; sort: TSort }) =>
	sort === "POINTS" ? (
		<span className={pointsColor(player.points)}>{signed(player.points)}</span>
	) : (
		<span className={player.wonLamports !== "0" ? "text-up" : "text-dim"}>
			{solLabel(player.wonLamports)}
		</span>
	);

const YouTag = () => (
	<span className="desk-tag border-accent bg-accent ml-2 text-[#0a0d05]">
		You
	</span>
);

/** The top three as cards, the leader raised in the middle on wide screens. */
const Podium = ({ players, sort }: { players: TPlayer[]; sort: TSort }) => {
	// Second, first, third from left to right on wide screens.
	const order = [1, 0, 2].filter((index) => index < players.length);

	return (
		<ol className="grid gap-3 pt-4 md:grid-cols-3 md:items-end">
			{order.map((index) => {
				const player = players[index];
				const style = PODIUM_STYLES[index];
				if (!player || !style) return null;

				return (
					<li
						className={`desk-panel flex flex-col gap-3 border-t-2 p-4 ${style.ring} ${style.lift} ${index === 0 ? "order-first md:order-none" : ""} ${player.isMe ? "bg-accent/5" : ""}`}
						key={player.userId}
					>
						<div className="flex items-baseline justify-between gap-3">
							<span
								className={`font-mono text-3xl font-bold tabular-nums ${style.text}`}
							>
								{style.label}
							</span>
							<span className="font-mono text-2xl font-semibold tabular-nums">
								<Headline player={player} sort={sort} />
								{sort === "WON" ? (
									<span className="text-mute ml-1 text-xs">SOL</span>
								) : null}
							</span>
						</div>

						<div className="text-ink truncate text-base font-semibold">
							{player.name}
							{player.isMe ? <YouTag /> : null}
						</div>

						<div className="text-dim flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-wider uppercase">
							<span>
								<b className="text-ink">{player.runs}</b>{" "}
								{player.runs === 1 ? "run" : "runs"}
							</span>
							<span>
								<b className="text-ink">{player.wins}</b>{" "}
								{player.wins === 1 ? "win" : "wins"}
							</span>
							{sort === "POINTS" ? (
								<span>
									<b className="text-ink">{solLabel(player.wonLamports)}</b> SOL
									won
								</span>
							) : (
								<span>
									<b className={pointsColor(player.points)}>
										{signed(player.points)}
									</b>{" "}
									pts
								</span>
							)}
						</div>
					</li>
				);
			})}
		</ol>
	);
};

const HEAD =
	"desk-label px-3 py-2 text-right font-normal first:text-left [&:nth-child(2)]:text-left";

const LeaderboardTable = ({
	players,
	sort,
}: {
	players: TPlayer[];
	sort: TSort;
}) => (
	<section className="desk-panel overflow-x-auto">
		<table className="w-full border-collapse text-sm md:min-w-[720px]">
			<thead>
				<tr className="border-line border-b">
					<th className={HEAD}>Rank</th>
					<th className={HEAD}>Player</th>
					<th className={`${HEAD} hidden md:table-cell`}>Runs</th>
					<th className={`${HEAD} hidden md:table-cell`}>Wins</th>
					<th className={`${HEAD} hidden md:table-cell`}>Top 3</th>
					<th className={`${HEAD} hidden md:table-cell`}>Best</th>
					<th className={`${HEAD} hidden md:table-cell`}>Avg pts</th>
					<th className={HEAD}>Points</th>
					<th className={HEAD}>devnet SOL won</th>
				</tr>
			</thead>

			<tbody className="font-mono tabular-nums">
				{players.map((player, index) => (
					<tr
						className={`border-line hover:bg-raised border-b last:border-b-0 ${player.isMe ? "bg-accent/5 shadow-[inset_3px_0_var(--color-accent)]" : ""}`}
						key={player.userId}
					>
						<td className="text-dim px-3 py-2 font-semibold">
							{String(index + 1).padStart(2, "0")}
						</td>
						<td className="text-ink max-w-56 truncate px-3 py-2 font-sans font-medium">
							{player.name}
							{player.isMe ? <YouTag /> : null}
						</td>
						<td className="hidden px-3 py-2 text-right md:table-cell">
							{player.runs}
						</td>
						<td className="hidden px-3 py-2 text-right md:table-cell">
							{player.wins}
						</td>
						<td className="hidden px-3 py-2 text-right md:table-cell">
							{player.podiums}
						</td>
						<td className="text-dim hidden px-3 py-2 text-right md:table-cell">
							{ordinal(player.bestRank)}
						</td>
						<td
							className={`hidden px-3 py-2 text-right md:table-cell ${pointsColor(player.avgPoints)}`}
						>
							{signed(player.avgPoints)}
						</td>
						<td
							className={`px-3 py-2 text-right ${sort === "POINTS" ? "font-semibold" : ""} ${pointsColor(player.points)}`}
						>
							{signed(player.points)}
						</td>
						<td
							className={`px-3 py-2 text-right ${sort === "WON" ? "font-semibold" : ""} ${player.wonLamports !== "0" ? "text-up" : "text-dim"}`}
						>
							{solLabel(player.wonLamports)}
						</td>
					</tr>
				))}
			</tbody>
		</table>
	</section>
);

const LeaderboardView = () => {
	const [period, setPeriod] = useState<TLeaderboardPeriod>("WEEK");
	const [sort, setSort] = useState<TSort>("POINTS");

	const { data, isLoading, isError } = api.run.leaderboard.useQuery(
		{ period },
		{ refetchInterval: 60_000 },
	);

	const players = data ? sortPlayers(data.players, sort) : [];

	return (
		<main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6">
			<section className="desk-panel flex flex-col md:flex-row md:items-stretch">
				<div className="flex flex-1 flex-col justify-center gap-1 px-4 py-3">
					<h1 className="font-mono text-xl font-bold tracking-tight">
						Leaderboard
					</h1>
					<p className="text-dim text-sm">
						Who beats the market most, across finished Lobbies, Dailies and
						Duels. Real players only: house squads and Time Machine replays
						don&apos;t count.
					</p>
				</div>

				<div className="flex">
					<Stat label="Players">{data?.players.length ?? "—"}</Stat>
					<Stat label="Runs scored">{data?.runsScored ?? "—"}</Stat>
					<Stat label="devnet SOL paid out">
						{data ? solLabel(data.paidOutLamports) : "—"}
					</Stat>
				</div>
			</section>

			<div className="flex flex-wrap items-center justify-between gap-3">
				<fieldset className="flex gap-1.5">
					<legend className="sr-only">Time window</legend>
					{PERIODS.map(({ value, label }) => (
						<button
							aria-pressed={period === value}
							className={tabClass(period === value)}
							key={value}
							onClick={() => setPeriod(value)}
							type="button"
						>
							{label}
						</button>
					))}
				</fieldset>

				<fieldset className="flex gap-1.5">
					<legend className="sr-only">Rank by</legend>
					{(Object.keys(SORTS) as TSort[]).map((value) => (
						<button
							aria-pressed={sort === value}
							className={tabClass(sort === value)}
							key={value}
							onClick={() => setSort(value)}
							type="button"
						>
							{SORTS[value].label}
						</button>
					))}
				</fieldset>
			</div>

			{isLoading ? (
				<p className="desk-panel text-dim px-4 py-10 text-center text-sm">
					Scoring finished Runs…
				</p>
			) : isError ? (
				<p className="desk-panel text-down px-4 py-10 text-center text-sm">
					Could not load the leaderboard. Try again in a moment.
				</p>
			) : players.length === 0 ? (
				<div className="desk-panel flex flex-col items-center gap-3 px-4 py-10 text-center">
					<p className="text-dim text-sm">
						No finished Runs with real players in this window yet.
					</p>
					<Link className="desk-btn desk-btn-primary" href="/runs">
						Join the next Lobby
					</Link>
				</div>
			) : (
				<>
					<Podium players={players.slice(0, 3)} sort={sort} />
					<LeaderboardTable players={players} sort={sort} />
				</>
			)}

			<p className="text-mute text-xs leading-relaxed">
				Points are beat-the-market points: each token scores 10 × its move since
				the bell minus the board&apos;s average move, Captain double, Short
				reversed. devnet SOL won is prize money from paid Runs on Solana devnet,
				test SOL with no real value. Cancelled paid Runs are left out.
			</p>
		</main>
	);
};

export default LeaderboardView;
