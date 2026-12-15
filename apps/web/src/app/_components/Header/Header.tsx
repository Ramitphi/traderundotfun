"use client";

import { RUN_THEME_CONFIG } from "@coinclash/packages";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { api } from "~/trpc/react";
import { THEME_STYLES } from "../Runs/runThemes";
import { clock, signed } from "../Runs/runUi";
import ConnectBtn from "./ConnectBtn";

const TAB =
	"flex h-full cursor-pointer items-center border-b-2 px-3.5 font-mono text-xs font-medium tracking-wider whitespace-nowrap uppercase transition-colors";

/** Free devnet SOL for paid Runs. Copies the player's address for the faucet form. */
const FaucetLink = () => {
	const { address } = useTradeWallet();

	return (
		<a
			className="border-edge text-dim hover:border-accent hover:text-accent flex h-8 items-center border px-2 font-mono text-[11px] font-semibold tracking-wider whitespace-nowrap uppercase transition-colors sm:px-2.5"
			href="https://faucet.solana.com/"
			onClick={() => {
				if (address) void navigator.clipboard?.writeText(address);
			}}
			rel="noreferrer"
			target="_blank"
			title={
				address
					? "Get free devnet SOL (test money) at faucet.solana.com. Your wallet address is copied: paste it there."
					: "Get free devnet SOL (test money) at faucet.solana.com"
			}
		>
			<span aria-hidden="true">💧</span>
			<span className="sr-only sm:not-sr-only sm:ml-1.5">Devnet faucet ↗</span>
		</a>
	);
};

const BellIn = ({ startsAt }: { startsAt: Date }) => (
	<b className="text-ink font-semibold tabular-nums">
		{clock(useCountdown(startsAt))}
	</b>
);

/** The strip of live facts in the top bar: what is playing now and what is next. */
const Ticker = () => {
	const { data: runs } = api.run.list.useQuery(undefined, {
		refetchInterval: 30_000,
	});

	const lobbies = runs?.filter(({ format }) => format === "LOBBY") ?? [];
	const liveLobby = lobbies.find(({ status }) => status === "LIVE");
	const nextLobby = lobbies
		.filter(({ status }) => status === "DRAFTING")
		.sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())[0];

	const { data: state } = api.run.state.useQuery(
		{ runId: liveLobby?.id ?? "" },
		{ enabled: liveLobby !== undefined, refetchInterval: 30_000 },
	);

	const { data: board } = api.run.board.useQuery(
		{ runId: liveLobby?.id ?? "" },
		{ enabled: liveLobby !== undefined, staleTime: 60_000 },
	);

	const live = liveLobby ? state?.live : undefined;

	const leader = live?.entries.reduce<(typeof live.entries)[number] | null>(
		(best, entry) => (best === null || entry.total > best.total ? entry : best),
		null,
	);

	const boardAvg = live?.boardAvg[live.tick] ?? 0;

	// The feed is newest first.
	const pump = live?.events.find((event) => event.type === "PUMP");
	const pumpSymbol =
		pump?.type === "PUMP"
			? board?.tokens.find(({ id }) => id === pump.tokenId)?.symbol
			: undefined;

	if (!liveLobby && !nextLobby) return null;

	return (
		<div className="border-line text-dim hidden min-w-0 flex-1 items-center gap-5 overflow-hidden border-l pl-5 font-mono text-[11px] font-medium whitespace-nowrap xl:flex">
			{liveLobby ? (
				<Link className="hover:text-ink" href={`/runs/${liveLobby.id}`}>
					LIVE{" "}
					<b
						className="font-semibold uppercase"
						style={{ color: THEME_STYLES[liveLobby.theme].color }}
					>
						{RUN_THEME_CONFIG[liveLobby.theme].label}
					</b>
					{live ? (
						<>
							{" "}
							MIN {Math.round((live.tick * live.tickSeconds) / 60)}/
							{Math.round((live.totalTicks * live.tickSeconds) / 60)}
						</>
					) : null}
				</Link>
			) : null}

			{live ? (
				<span>
					BOARD AVG{" "}
					<b
						className={`font-semibold tabular-nums ${boardAvg < 0 ? "text-down" : "text-up"}`}
					>
						{signed(boardAvg)}%
					</b>
				</span>
			) : null}

			{leader ? (
				<span>
					LEADER{" "}
					<b className="text-ink font-semibold tabular-nums">
						{leader.name} {signed(leader.total)}
					</b>
				</span>
			) : null}

			{nextLobby ? (
				<Link className="hover:text-ink" href={`/runs/${nextLobby.id}`}>
					NEXT BELL{" "}
					<b
						className="font-semibold uppercase"
						style={{ color: THEME_STYLES[nextLobby.theme].color }}
					>
						{RUN_THEME_CONFIG[nextLobby.theme].label}
					</b>{" "}
					<BellIn startsAt={nextLobby.startsAt} />
				</Link>
			) : null}

			{pump?.type === "PUMP" && pumpSymbol ? (
				<span>
					PUMP <b className="text-ink font-semibold">{pumpSymbol}</b>{" "}
					<b className="text-up font-semibold tabular-nums">
						{signed(pump.movePct)}%
					</b>
				</span>
			) : null}
		</div>
	);
};

export const Navbar = () => {
	const router = useRouter();
	const pathname = usePathname();

	// The Time Machine needs no wallet: one click builds a board and opens it.
	const practice = api.run.createPractice.useMutation({
		onSuccess: ({ runId }) => router.push(`/runs/${runId}`),
	});

	// A Time Machine Run lives under /runs too: light its own tab instead.
	const runId = /^\/runs\/([^/?#]+)/.exec(pathname)?.[1];
	const { data: openRun } = api.run.board.useQuery(
		{ runId: runId ?? "" },
		{ enabled: runId !== undefined, staleTime: 60_000 },
	);
	const onTimeMachine = runId !== undefined && openRun?.format === "PRACTICE";
	const onRuns = pathname.startsWith("/runs") && !onTimeMachine;
	const onLeaderboard = pathname.startsWith("/leaderboard");
	const onHowItWorks = pathname.startsWith("/how-it-works");

	return (
		<header className="border-line bg-panel sticky top-0 z-50 border-b">
			<nav className="flex h-11 items-center gap-4 px-4">
				<Link
					className="text-ink shrink-0 font-mono text-base font-bold tracking-tight whitespace-nowrap"
					href="/runs"
				>
					traderun<span className="text-accent">.fun</span>
				</Link>

				<div className="flex h-full min-w-0 [scrollbar-width:none] overflow-x-auto">
					<Link
						className={`${TAB} ${onRuns ? "border-accent text-accent" : "text-dim hover:text-ink border-transparent"}`}
						href="/runs"
					>
						Runs
					</Link>

					<button
						className={`${TAB} ${onTimeMachine ? "border-accent text-accent" : "text-dim hover:text-ink border-transparent"} disabled:cursor-wait`}
						disabled={practice.isPending}
						onClick={() => practice.mutate()}
						type="button"
					>
						{practice.isPending ? "Starting…" : "Time Machine"}
					</button>

					<Link
						className={`${TAB} ${onLeaderboard ? "border-accent text-accent" : "text-dim hover:text-ink border-transparent"}`}
						href="/leaderboard"
					>
						Leaderboard
					</Link>

					<Link
						className={`${TAB} ${onHowItWorks ? "border-accent text-accent" : "text-dim hover:text-ink border-transparent"} whitespace-nowrap`}
						href="/how-it-works"
					>
						How it works
					</Link>
				</div>

				<Ticker />

				<div className="ml-auto flex shrink-0 items-center gap-2">
					<FaucetLink />
					<ConnectBtn />
				</div>
			</nav>
		</header>
	);
};
