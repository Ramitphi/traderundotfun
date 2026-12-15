import {
	BOARD_RULES,
	HEAT_BANDS,
	RUN_FORMAT_CONFIG,
	RUN_REWARD_CONFIG,
	RUN_RULES,
	SPRINT_DRAFT_MINUTES,
} from "@coinclash/packages";
import Link from "next/link";
import type { ReactNode } from "react";
import CoinGeckoCredit from "../_components/CoinGeckoCredit";

export const metadata = { title: "How it works · traderun.fun" };

const R = RUN_RULES;
const B = BOARD_RULES;
const PRIZE = RUN_REWARD_CONFIG.prizePoolPercentage;
const FEE = RUN_REWARD_CONFIG.platformFeePercentage;

const usd = (value: number) =>
	value >= 1_000_000 ? `$${value / 1_000_000}M` : `$${value / 1_000}k`;

const SECTIONS = [
	["draft", "1 · Draft"],
	["roles", "2 · Captain & Short"],
	["scoring", "3 · Scoring"],
	["moves", "4 · Moves"],
	["formats", "5 · Formats"],
	["prizes", "6 · Prizes"],
	["data", "7 · Data"],
] as const;

const Section = ({
	id,
	title,
	children,
}: {
	id: string;
	title: string;
	children: ReactNode;
}) => (
	<section className="desk-panel scroll-mt-16" id={id}>
		<h2 className="desk-head">
			<span>{title}</span>
		</h2>
		<div className="text-dim flex flex-col gap-3 p-4 leading-relaxed">
			{children}
		</div>
	</section>
);

const Rule = ({ label, children }: { label: string; children: ReactNode }) => (
	<li className="border-line flex flex-col gap-0.5 border-t py-2 first:border-t-0 sm:flex-row sm:gap-4">
		<span className="text-ink shrink-0 font-semibold sm:w-44">{label}</span>
		<span>{children}</span>
	</li>
);

const EXAMPLE = [
	{ symbol: "MOTH", pct: 5, role: "Captain", points: 60 },
	{ symbol: "KOI", pct: 2, role: "", points: 0 },
	{ symbol: "FERN", pct: -1, role: "", points: -30 },
	{ symbol: "ZAP", pct: 8, role: "", points: 60 },
	{ symbol: "OWL", pct: -4, role: "Short", points: 60 },
] as const;

const FORMATS = [
	{
		...RUN_FORMAT_CONFIG.LOBBY,
		when: "A new one every 30 minutes, on a themed board",
		entry: "Free, or a paid table for devnet SOL",
	},
	{
		...RUN_FORMAT_CONFIG.SPRINT,
		when: `Starts ${SPRINT_DRAFT_MINUTES} minutes after anyone clicks Sprint`,
		entry: "0.01 devnet SOL when Solana devnet is reachable, else free",
	},
	{
		...RUN_FORMAT_CONFIG.DUEL,
		when: "You create it and send the link to one friend",
		entry: "Free, 0.05 or 0.1 devnet SOL each",
	},
	{
		...RUN_FORMAT_CONFIG.DAILY,
		when: "One board for the whole day, scored every 5 minutes",
		entry: "Paid in devnet SOL",
	},
	{
		...RUN_FORMAT_CONFIG.PRACTICE,
		when: "A mystery hour from the past, replayed in 60 seconds",
		entry: "Free, no wallet needed",
	},
];

const minutes = (value: number) =>
	value >= 60 ? `${value / 60} h` : `${value} min`;

export default function HowItWorksPage() {
	return (
		<div className="text-ink mx-auto flex max-w-4xl flex-col gap-3 p-3 text-[13px]">
			<header className="desk-panel flex flex-col gap-3 p-4">
				<p className="desk-label">How it works</p>
				<h1 className="text-xl font-bold tracking-tight sm:text-2xl">
					Draft {R.squadSize} small Solana tokens. Beat the board average.
				</h1>
				<p className="text-dim max-w-2xl leading-relaxed">
					traderun.fun is a fantasy game, not trading. You never buy a token.
					You pick a squad from a board of {B.size} small Solana tokens, the
					bell rings, and your squad scores on how its tokens move against the
					rest of the board, using live prices from the CoinGecko API. Paid Runs
					use devnet SOL, which is test money with no real value.
				</p>

				<nav aria-label="Sections" className="flex flex-wrap gap-1.5">
					{SECTIONS.map(([id, label]) => (
						<a
							className="border-edge text-dim hover:text-ink hover:border-accent border px-2 py-1 font-mono text-[11px]"
							href={`#${id}`}
							key={id}
						>
							{label}
						</a>
					))}
				</nav>
			</header>

			<Section id="draft" title="1 · Draft your squad">
				<p>
					Every Run has its own board of {B.size} tokens, picked from
					CoinGecko&apos;s on-chain data: trending pools, new pools and big
					movers. Each token has a <b className="text-ink">heat</b> price
					between {B.heatMin} and {B.heatMax}. You pick {R.squadSize} tokens and
					their heat must add up to {R.heatBudget} or less.
				</p>
				<ul>
					<Rule label="What heat means">
						Hotter tokens swing harder, so they cost more. Heat is 55% how wild
						the price has been, 25% how thin the pool&apos;s liquidity is, and
						20% how young the token is, ranked against the rest of the board.
					</Rule>
					<Rule label="Heat bands">
						Calm {B.heatMin}–{HEAT_BANDS[0].max} · Hot {HEAT_BANDS[0].max + 1}–
						{HEAT_BANDS[1].max} · Wild {HEAT_BANDS[1].max + 1}–{B.heatMax}. One
						Wild token plus four Calm ones fits; five Wild ones does not.
					</Rule>
					<Rule label="Who gets on a board">
						Pools with at least {usd(B.minLiquidityUsd)} liquidity,{" "}
						{usd(B.minVolume24hUsd)} of 24-hour volume, a value under{" "}
						{usd(B.maxFdvUsd)}, at least {B.minUniqueTraders1h} different
						traders in the last hour, and {B.minPoolAgeHours}+ hours of price
						history. Stablecoins and wrapped tokens are left out.
					</Rule>
					<Rule label="Locking in">
						Save your squad before the bell. After the bell the squad is locked,
						apart from your two moves (section 4).
					</Rule>
				</ul>
			</Section>

			<Section id="roles" title="2 · Name a Captain and a Short">
				<ul>
					<Rule label="Captain">
						One of your five scores {R.captainMultiplier}× its points, good or
						bad.
					</Rule>
					<Rule label="Short">
						One of your five scores in reverse: if it trails the board you gain,
						if it beats the board you lose. Pick the token you think will fall
						behind.
					</Rule>
					<Rule label="The other three">Score normally.</Rule>
				</ul>
			</Section>

			<Section id="scoring" title="3 · How points are scored">
				<p className="border-accent text-ink border-l-2 pl-3 font-mono">
					points = {R.pointsPerPct} × (token&apos;s % move since the bell −
					board average % move)
				</p>
				<p>
					The board average is the average move of all {B.size} tokens on the
					board. So it is not enough for your token to go up: it has to go up{" "}
					<i>more than the board</i>. If the whole market dumps and your token
					only dips a little, it still scores. Your squad&apos;s total is the
					sum of its five tokens.
				</p>

				<div className="border-line overflow-x-auto border">
					<table className="w-full text-left font-mono text-xs">
						<caption className="text-mute border-line border-b p-2 text-left font-sans">
							Example: the board average is +2% at the end.
						</caption>
						<thead className="text-mute">
							<tr>
								<th className="p-2 font-normal">Token</th>
								<th className="p-2 font-normal">Move</th>
								<th className="p-2 font-normal">vs board</th>
								<th className="p-2 font-normal">Role</th>
								<th className="p-2 text-right font-normal">Points</th>
							</tr>
						</thead>
						<tbody>
							{EXAMPLE.map((row) => (
								<tr className="border-line border-t" key={row.symbol}>
									<td className="text-ink p-2">{row.symbol}</td>
									<td className="p-2">
										{row.pct > 0 ? "+" : ""}
										{row.pct}%
									</td>
									<td className="p-2">
										{row.pct - 2 > 0 ? "+" : ""}
										{row.pct - 2}%
									</td>
									<td className="p-2">
										{row.role === "Captain"
											? "Captain ×2"
											: row.role === "Short"
												? "Short, reversed"
												: "–"}
									</td>
									<td
										className={`p-2 text-right font-semibold ${row.points > 0 ? "text-up" : row.points < 0 ? "text-down" : "text-dim"}`}
									>
										{row.points > 0 ? "+" : ""}
										{row.points}
									</td>
								</tr>
							))}
							<tr className="border-edge text-ink border-t">
								<td className="p-2 font-semibold" colSpan={4}>
									Squad total
								</td>
								<td className="text-up p-2 text-right font-semibold">+150</td>
							</tr>
						</tbody>
					</table>
				</div>

				<ul>
					<Rule label="When scores update">
						Once a minute (every 5 minutes in the Daily). The price used is the
						close of the last finished 1-minute candle, so scores land about 15
						seconds after each minute ends. The Run page counts down to the next
						update.
					</Rule>
					<Rule label="Quiet minutes">
						If a token has no trades in a minute, its last price carries
						forward.
					</Rule>
					<Rule label="Gain cap">
						A token&apos;s gain counts up to +{R.maxTokenPct}%, so one freak
						candle can&apos;t decide a Run.
					</Rule>
					<Rule label="Rugs">
						If a token falls {R.rugDropPct}% below its bell price it is rugged:
						it stops scoring and is frozen at −{R.rugPenalty} points (+
						{R.rugPenalty} if it was your Short).
					</Rule>
					<Rule label="Ranks">
						Highest total wins. Equal totals share a rank.
					</Rule>
				</ul>
			</Section>

			<Section id="moves" title="4 · Your two moves">
				<p>
					While a Run is live you get two moves, each once per Run. A move lands
					at the end of the current minute, at a price nobody has seen yet, so
					you can&apos;t time it against a candle that already happened.
				</p>
				<ul>
					<Rule label="Take Profit">
						Freezes one token&apos;s points where they are. Use it to bank a
						token that has run up before it falls back.
					</Rule>
					<Rule label="Swap">
						Replaces one token with another from the same board. The old token
						keeps the points it already earned; the new one takes over its role
						(Captain or Short) and scores from the next minute. Your squad must
						still fit the heat budget.
					</Rule>
					<Rule label="Last minute">
						No moves in the final minute of a Run.
					</Rule>
				</ul>
			</Section>

			<Section id="formats" title="5 · Ways to play">
				<div className="border-line overflow-x-auto border">
					<table className="w-full text-left text-xs">
						<thead className="text-mute">
							<tr>
								<th className="p-2 font-normal">Format</th>
								<th className="p-2 font-normal">Length</th>
								<th className="p-2 font-normal">When</th>
								<th className="p-2 font-normal">Entry</th>
							</tr>
						</thead>
						<tbody>
							{FORMATS.map((format) => (
								<tr
									className="border-line border-t align-top"
									key={format.value}
								>
									<td className="text-ink p-2 font-semibold whitespace-nowrap">
										{format.label}
									</td>
									<td className="p-2 font-mono whitespace-nowrap">
										{format.value === "PRACTICE"
											? "60 s"
											: minutes(format.durationMinutes)}
									</td>
									<td className="p-2">{format.when}</td>
									<td className="p-2">{format.entry}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p>
					<b className="text-ink">House squads.</b> Free Runs and every Sprint
					are topped up at the bell with house squads run by traderun.fun, so
					there is always a leaderboard to climb. They carry a{" "}
					<span className="text-ink font-mono">Bot</span> tag, they are not real
					players, and they never take a prize. Paid Lobbies, Duels and Dailies
					never get house squads.
				</p>
			</Section>

			<Section id="prizes" title="6 · Paid Runs and prizes (devnet)">
				<p>
					Paid Runs run on Solana <b className="text-ink">devnet</b>, a test
					network. Devnet SOL is free test money with no real value. Our
					on-chain program holds the entry fees until the Run ends, then pays
					out.
				</p>
				<ul>
					<Rule label="The split">
						{FEE}% of the pool goes to the treasury, {PRIZE}% to the players.
						With two paying players the winner takes the {PRIZE}%. With three or
						more, it is split 50% / 30% / 20% between the top three.
					</Rule>
					<Rule label="Not enough players">
						A paid Lobby, Duel or Daily with fewer than two paying players is
						cancelled and every fee is refunded. A Sprint always plays: if you
						are the only payer you get {PRIZE}% of your fee back.
					</Rule>
					<Rule label="Claim">
						When a paid Run ends, open it and press{" "}
						<span className="text-ink">Claim</span> (or{" "}
						<span className="text-ink">Claim refund</span>). Payouts are also
						sent automatically in the background, and every payment links to
						Solana Explorer.
					</Rule>
					<Rule label="Fair play">
						Each squad is sealed with a hash on chain before the bell, and the
						final results are hashed on chain too, so nobody can change a squad
						or a result afterwards.
					</Rule>
				</ul>
			</Section>

			<Section id="data" title="7 · Where the data comes from">
				<p>
					Boards, prices and 1-minute candles come from the CoinGecko API&apos;s
					on-chain (GeckoTerminal) endpoints for Solana pools. The Time Machine
					replays real past candles from the same source.
				</p>
				<p className="text-mute text-xs">
					<CoinGeckoCredit />
				</p>
			</Section>

			<div className="desk-panel flex flex-wrap items-center gap-3 p-4">
				<span className="text-ink font-semibold">Ready?</span>
				<Link className="desk-btn" href="/runs">
					Browse the Lobbies
				</Link>
			</div>
		</div>
	);
}
