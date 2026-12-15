import type { TLeaderboardPeriod } from "@coinclash/packages";
import { db } from "~/server/db";
import { getRunState, scheduleOnchainSweep } from "./run.service";

const HOUR_MS = 60 * 60 * 1000;

const PERIOD_MS: Record<TLeaderboardPeriod, number | null> = {
	DAY: 24 * HOUR_MS,
	WEEK: 7 * 24 * HOUR_MS,
	ALL: null,
};

/** How many unsettled Runs one leaderboard request may score, to keep it quick. */
const CATCH_UP_LIMIT = 2;

/**
 * Runs are scored when someone opens them after the end. A Run nobody has
 * opened since would be missing from the leaderboard, so score a couple of
 * the most recent ones here. Settling is safe to repeat.
 */
const settleRecentRuns = async (now: number) => {
	const pending = await db.run.findMany({
		where: {
			settledAt: null,
			format: { not: "PRACTICE" },
			endsAt: {
				lt: new Date(now - 2 * 60 * 1000),
				gt: new Date(now - 48 * HOUR_MS),
			},
			entries: { some: { isBot: false } },
		},
		orderBy: { endsAt: "desc" },
		take: CATCH_UP_LIMIT,
		select: { id: true },
	});

	for (const { id } of pending) {
		try {
			await getRunState(id, { userId: null });
		} catch (error) {
			console.error(`[leaderboard] could not score run ${id}`, error);
		}
	}
};

interface IPlayerRow {
	userId: string;
	name: string;
	isMe: boolean;
	runs: number;
	wins: number;
	podiums: number;
	bestRank: number;
	points: number;
	paidRuns: number;
	wonLamports: bigint;
}

/**
 * Real players across finished Runs: Lobbies, Daily and Duels. House squads,
 * Time Machine replays and cancelled paid Runs do not count.
 */
export const getLeaderboard = async (
	period: TLeaderboardPeriod,
	viewerUserId: string | null,
) => {
	const now = Date.now();

	// Paid Runs waiting on Solana (refunds, prizes) move along from here too.
	await scheduleOnchainSweep();

	await settleRecentRuns(now);

	const windowMs = PERIOD_MS[period];

	const entries = await db.runEntry.findMany({
		where: {
			isBot: false,
			userId: { not: null },
			finalRank: { not: null },
			run: {
				format: { not: "PRACTICE" },
				settledAt: { not: null },
				...(windowMs === null
					? {}
					: { endsAt: { gte: new Date(now - windowMs) } }),
				OR: [{ onchainStatus: null }, { onchainStatus: { not: "CANCELLED" } }],
			},
		},
		select: {
			userId: true,
			runId: true,
			finalScore: true,
			finalRank: true,
			prizeLamports: true,
			user: { select: { userName: true, walletAddress: true } },
			run: { select: { entryFeeLamports: true } },
		},
	});

	const players = new Map<string, IPlayerRow>();
	const runIds = new Set<string>();
	let paidOutLamports = 0n;

	for (const entry of entries) {
		if (!entry.userId || !entry.user || entry.finalRank === null) continue;

		runIds.add(entry.runId);

		const { walletAddress, userName } = entry.user;

		const row = players.get(entry.userId) ?? {
			userId: entry.userId,
			name:
				userName ?? `${walletAddress.slice(0, 4)}…${walletAddress.slice(-4)}`,
			isMe: entry.userId === viewerUserId,
			runs: 0,
			wins: 0,
			podiums: 0,
			bestRank: Number.MAX_SAFE_INTEGER,
			points: 0,
			paidRuns: 0,
			wonLamports: 0n,
		};

		const won = entry.prizeLamports ?? 0n;

		row.runs += 1;
		row.wins += entry.finalRank === 1 ? 1 : 0;
		row.podiums += entry.finalRank <= 3 ? 1 : 0;
		row.bestRank = Math.min(row.bestRank, entry.finalRank);
		row.points += entry.finalScore ?? 0;
		row.paidRuns += entry.run.entryFeeLamports > 0n ? 1 : 0;
		row.wonLamports += won;

		paidOutLamports += won;

		players.set(entry.userId, row);
	}

	const rows = [...players.values()]
		.sort((a, b) => b.points - a.points || b.wins - a.wins)
		.map(({ wonLamports, ...row }) => ({
			...row,
			points: Math.round(row.points * 10) / 10,
			avgPoints: Math.round((row.points / row.runs) * 10) / 10,
			/** Lamports as a string. */
			wonLamports: wonLamports.toString(),
		}));

	return {
		period,
		players: rows,
		runsScored: runIds.size,
		/** Lamports as a string: every prize paid in the window. */
		paidOutLamports: paidOutLamports.toString(),
	};
};
