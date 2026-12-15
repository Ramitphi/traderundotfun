import {
	BOARD_RULES,
	buildBoard,
	buildRunEvents,
	draftBotSquads,
	type IMoveRecord,
	type IRunTimeline,
	LOBBY_SLOT_MS,
	lobbyThemeAt,
	RUN_FORMAT_CONFIG,
	RUN_REWARD_CONFIG,
	RUN_RULES,
	RUN_THEME_CONFIG,
	rankAt,
	SPRINT_DRAFT_MINUTES,
	scoreRun,
	type TRunEvent,
	type TRunFormat,
	type TRunPickInput,
	type TRunStatus,
	type TRunTheme,
	validateSquad,
} from "@coinclash/packages";
import { after } from "next/server";
import { boardPreimage, resultPreimage, squadPreimage } from "~/onchain/hashes";
import { db } from "~/server/db";
import {
	defaultMarketSource,
	getBoardInputs,
	getPoolCandles,
	mapLimited,
	type TMarketSource,
} from "~/server/market";
import { SOLANA_CLUSTER } from "~/server/onchain/house";
import {
	anchorRun,
	LATE_SEAL_SAVE_MS,
	onchainInfo,
	readOnchainRun,
	SealError,
	syncRun,
	verifySeal,
} from "~/server/onchain/runs";
import { Prisma } from "../../../../generated/prisma";
import { calculateSolFee } from "./token.service";

export type TRunErrorCode =
	| "BAD_REQUEST"
	| "NOT_FOUND"
	| "FORBIDDEN"
	| "UNAVAILABLE";

export class RunError extends Error {
	constructor(
		message: string,
		public code: TRunErrorCode = "BAD_REQUEST",
	) {
		super(message);
	}
}

const MINUTE_MS = 60_000;

/** The Daily bell: 14:30 UTC, which is 8pm in India. */
const DAILY_BELL_UTC_MINUTES = 14 * 60 + 30;

/** A candle shows up a few seconds after its minute closes, so scoring trails the clock slightly. */
const DATA_LAG_SECONDS = 15;

/** Candles fetched before the bell, so a token that last traded a while ago still has a bell price. */
const LOOKBACK_TICKS = 30;

/** Time Machine replays an hour picked from this far back. Boards for it need pools at least this old. */
const PRACTICE_WINDOW_HOURS = 48;

const PRACTICE_BOTS = 9;

const toSec = (date: Date) => Math.floor(date.getTime() / 1000);

interface IFinalState {
	timeline: IRunTimeline;
	events: TRunEvent[];
}

const statusOf = (
	run: { format: TRunFormat; startsAt: Date; endsAt: Date },
	now: number,
	hasHumanEntry: boolean,
): TRunStatus => {
	// A Time Machine run replays the past: it is over as soon as it is played.
	if (run.format === "PRACTICE") return hasHumanEntry ? "ENDED" : "DRAFTING";

	if (now < run.startsAt.getTime()) return "DRAFTING";

	return now < run.endsAt.getTime() ? "LIVE" : "ENDED";
};

const displayNameOf = (user: {
	userName: string | null;
	walletAddress: string;
}) =>
	user.userName ??
	`${user.walletAddress.slice(0, 4)}…${user.walletAddress.slice(-4)}`;

/** The fields of a board token that a Run stores. */
type TBoardRow = Pick<
	Prisma.RunTokenCreateWithoutRunInput,
	| "tokenAddress"
	| "poolAddress"
	| "symbol"
	| "name"
	| "imageUrl"
	| "coinGeckoId"
	| "dex"
	| "source"
	| "heat"
	| "priceUsd"
	| "liquidityUsd"
	| "fdvUsd"
	| "volume24hUsd"
	| "change1hPct"
	| "change24hPct"
	| "uniqueTraders1h"
	| "poolCreatedAt"
>;

/** Creates a Run with a freshly built board, or a copy of another Run's. */
const createRun = async ({
	format,
	theme = "CLASSIC",
	name,
	startsAt,
	slotKey,
	createdById,
	minPoolAgeHours,
	entryFeeLamports = 0n,
	entryFeeUsd = null,
	ifStakeFails = "fail",
	boardFrom,
}: {
	format: TRunFormat;
	theme?: TRunTheme;
	/** A fixed name, or one built from the theme the Run ends up with. */
	name: string | ((theme: TRunTheme) => string);
	startsAt: Date;
	slotKey?: string;
	createdById?: string;
	minPoolAgeHours?: number;
	/** Above 0, a staked Run: it must exist on Solana to take entry fees. */
	entryFeeLamports?: bigint;
	/** The dollar amount the fee was converted from, for display. */
	entryFeeUsd?: number | null;
	/**
	 * When a staked Run cannot be recorded on Solana: "fail" refuses to create
	 * it (a Duel someone asked for), "free" opens it free with house bots
	 * instead (a scheduled Lobby or Daily, so the Runs page is never empty).
	 */
	ifStakeFails?: "fail" | "free" | "drop";
	/** Copy the theme and board of this Run (a paid Lobby beside its free twin). */
	boardFrom?: string;
}) => {
	const source = defaultMarketSource();
	const now = new Date();

	const buildFor = async (boardTheme: TRunTheme) => {
		const { candidates, top100Ids, majorSymbols } = await getBoardInputs(
			source,
			boardTheme,
		);
		const { rules, accepts, mixSources, order } = RUN_THEME_CONFIG[boardTheme];

		return buildBoard(candidates, {
			top100Ids,
			majorSymbols,
			now,
			minPoolAgeHours,
			rules,
			accepts,
			mixSources,
			order,
		});
	};

	const twin = boardFrom
		? await db.run.findUnique({
				where: { id: boardFrom },
				include: { tokens: true },
			})
		: null;

	if (twin) theme = twin.theme;

	let board: TBoardRow[] = twin ? twin.tokens : await buildFor(theme);

	// Too few tokens match the theme right now: play this slot on a Classic board.
	if (!twin && board.length < BOARD_RULES.minSize && theme !== "CLASSIC") {
		console.warn(
			`[runs] ${theme} board has ${board.length} tokens; using CLASSIC`,
		);

		theme = "CLASSIC";
		board = await buildFor(theme);
	}

	if (board.length < BOARD_RULES.minSize) {
		throw new RunError(
			"Not enough tokens pass the board's safety checks right now. Try again in a few minutes.",
			"UNAVAILABLE",
		);
	}

	const config = RUN_FORMAT_CONFIG[format];

	const run = await db.run.create({
		data: {
			format,
			theme,
			name: typeof name === "function" ? name(theme) : name,
			slotKey,
			createdById,
			draftOpensAt: now,
			startsAt,
			endsAt: new Date(startsAt.getTime() + config.durationMinutes * MINUTE_MS),
			tickSeconds: config.tickSeconds,
			maxPlayers: config.maxPlayers,
			heatBudget: RUN_RULES.heatBudget,
			dataSource: source,
			tokens: {
				create: board.map((token) => ({
					tokenAddress: token.tokenAddress,
					poolAddress: token.poolAddress,
					symbol: token.symbol,
					name: token.name,
					imageUrl: token.imageUrl,
					coinGeckoId: token.coinGeckoId,
					dex: token.dex,
					source: token.source,
					heat: token.heat,
					priceUsd: token.priceUsd,
					liquidityUsd: token.liquidityUsd,
					fdvUsd: token.fdvUsd,
					volume24hUsd: token.volume24hUsd,
					change1hPct: token.change1hPct,
					change24hPct: token.change24hPct,
					uniqueTraders1h: token.uniqueTraders1h,
					poolCreatedAt: token.poolCreatedAt,
				})),
			},
			entryFeeLamports,
			entryFeeUsd: entryFeeLamports > 0n ? entryFeeUsd : null,
		},
	});

	// The Time Machine replays the past and stays off-chain.
	if (format !== "PRACTICE") {
		await anchorOnchain(run.id, entryFeeLamports > 0n, ifStakeFails);
	}

	return run;
};

/** A staked Run must reach Solana; a free one gives up quickly so a slow network never holds up the game. */
const ANCHOR_TIMEOUT_MS = { staked: 25_000, stakedOrFree: 10_000, free: 8_000 };
const SYNC_TIMEOUT_MS = 15_000;

const withTimeout = <T>(promise: Promise<T>, ms: number) =>
	Promise.race([
		promise,
		new Promise<never>((_, reject) =>
			setTimeout(() => reject(new Error("timed out")), ms),
		),
	]);

/** Moves the Run forward on Solana, without ever failing or stalling the game. */
const syncOnchain = async (runId: string) => {
	try {
		await withTimeout(syncRun(runId), SYNC_TIMEOUT_MS);
	} catch (error) {
		console.error(`[onchain] sync of run ${runId} is slow or failed`, {
			message: error instanceof Error ? error.message : "unknown",
		});
	}
};

/**
 * Records the Run and its board hash on Solana. A free Run plays on if this
 * fails; a staked Run cannot exist without its on-chain account.
 */
const anchorOnchain = async (
	runId: string,
	staked: boolean,
	ifStakeFails: "fail" | "free" | "drop",
) => {
	try {
		const anchored = await withTimeout(
			anchorRun(runId),
			ANCHOR_TIMEOUT_MS[
				!staked ? "free" : ifStakeFails === "fail" ? "staked" : "stakedOrFree"
			],
		);

		if (!anchored && staked) throw new Error("on-chain features are off");
	} catch (error) {
		console.error(`[onchain] could not record run ${runId} on Solana`, {
			message: error instanceof Error ? error.message : "unknown",
		});

		if (staked && ifStakeFails === "free") {
			// Nobody has paid yet, so the Run simply opens free, with house bots.
			await db.run.update({
				where: { id: runId },
				data: { entryFeeLamports: 0n, entryFeeUsd: null },
			});
		} else if (staked && ifStakeFails === "drop") {
			// A paid Lobby next to a free one: without Solana it is simply not offered.
			await db.run.delete({ where: { id: runId } });

			throw new RunError("Solana is unavailable", "UNAVAILABLE");
		} else if (staked) {
			await db.run.delete({ where: { id: runId } });

			throw new RunError(
				"Could not open a staked Run on Solana right now. Try again, or play a free Duel.",
				"UNAVAILABLE",
			);
		}
	}
};

const slotLabel = (date: Date) => date.toISOString().slice(0, 16);

/** The scheduled Runs that should exist right now: upcoming Lobbies and the next Daily. */
const scheduledSlots = (now: number) => {
	const nextLobby =
		Math.floor(now / LOBBY_SLOT_MS) * LOBBY_SLOT_MS + LOBBY_SLOT_MS;

	const lobbyBells = [nextLobby];

	// With the bell minutes away, open the following Lobby too so there is time to draft.
	if (nextLobby - now < 10 * MINUTE_MS)
		lobbyBells.push(nextLobby + LOBBY_SLOT_MS);

	const day = 24 * 60 * MINUTE_MS;
	let dailyBell =
		Math.floor(now / day) * day + DAILY_BELL_UTC_MINUTES * MINUTE_MS;

	if (dailyBell <= now) dailyBell += day;

	// Each Lobby slot has a free Lobby (points, house bots) and a paid one
	// beside it on the same board (entry fee into the program, no bots).
	return [
		...lobbyBells.flatMap((bell) => {
			const free = {
				format: "LOBBY" as const,
				theme: lobbyThemeAt(bell),
				name: (theme: TRunTheme) => `${RUN_THEME_CONFIG[theme].label} Lobby`,
				startsAt: new Date(bell),
				slotKey: `LOBBY:${slotLabel(new Date(bell))}`,
				paid: false,
			};

			return [
				free,
				{
					...free,
					name: (theme: TRunTheme) =>
						`${RUN_THEME_CONFIG[theme].label} Lobby · Paid`,
					slotKey: `LOBBY-PAID:${slotLabel(new Date(bell))}`,
					paid: true,
					twinSlotKey: free.slotKey,
				},
			];
		}),
		{
			format: "DAILY" as const,
			theme: undefined,
			name: "Daily",
			startsAt: new Date(dailyBell),
			slotKey: `DAILY:${slotLabel(new Date(dailyBell))}`,
			paid: true,
		},
	];
};

/**
 * The entry fee of a scheduled Lobby or Daily, in lamports, converted from its
 * dollar fee at today's SOL price. Free when on-chain Runs are off or the price
 * cannot be read, so a scheduled Run always opens.
 */
const scheduledEntryFee = async (
	format: TRunFormat,
	theme: TRunTheme | undefined,
): Promise<{ entryFeeLamports: bigint; entryFeeUsd: number | null }> => {
	const usd = theme
		? RUN_THEME_CONFIG[theme].entryFeeUsd
		: RUN_FORMAT_CONFIG[format].entryFeeUsd;

	if (usd <= 0 || !(await onchainInfo())) {
		return { entryFeeLamports: 0n, entryFeeUsd: null };
	}

	try {
		const { lamports } = await calculateSolFee(usd, {
			simulated: defaultMarketSource() === "simulated",
		});

		return { entryFeeLamports: BigInt(lamports), entryFeeUsd: usd };
	} catch (error) {
		console.error("[onchain] no SOL price; opening the Run free", {
			message: error instanceof Error ? error.message : "unknown",
		});

		return { entryFeeLamports: 0n, entryFeeUsd: null };
	}
};

let ensuring: Promise<void> | null = null;

const paidLobbyRetryAt = new Map<string, number>();

/**
 * Creates any scheduled Run that does not exist yet. Called when someone opens
 * the Runs page, so no background job is needed; the unique slot key means two
 * visitors cannot create the same Run twice.
 */
export const ensureScheduledRuns = () => {
	ensuring ??= (async () => {
		const slots = scheduledSlots(Date.now());

		const existing = await db.run.findMany({
			where: { slotKey: { in: slots.map(({ slotKey }) => slotKey) } },
			select: { slotKey: true, id: true },
		});

		const idBySlot = new Map(
			existing.map(({ slotKey, id }) => [slotKey ?? "", id]),
		);

		const now = Date.now();

		for (const slot of slots) {
			if (idBySlot.has(slot.slotKey)) continue;

			const isPaidLobby = "twinSlotKey" in slot;

			// A paid Lobby that just failed to reach Solana is retried later,
			// not on every page view.
			if (isPaidLobby && (paidLobbyRetryAt.get(slot.slotKey) ?? 0) > now) {
				continue;
			}

			const fee = slot.paid
				? await scheduledEntryFee(slot.format, slot.theme)
				: { entryFeeLamports: 0n, entryFeeUsd: null };

			// Without on-chain Runs (or a SOL price) there is no paid Lobby,
			// only the free one, exactly as before.
			if (isPaidLobby && fee.entryFeeLamports === 0n) continue;

			try {
				const run = await createRun({
					format: slot.format,
					theme: slot.theme,
					name: slot.name,
					startsAt: slot.startsAt,
					slotKey: slot.slotKey,
					...fee,
					ifStakeFails: isPaidLobby ? "drop" : "free",
					boardFrom:
						"twinSlotKey" in slot
							? idBySlot.get(slot.twinSlotKey as string)
							: undefined,
				});

				idBySlot.set(slot.slotKey, run.id);
			} catch (error) {
				if (isPaidLobby) {
					paidLobbyRetryAt.set(slot.slotKey, now + 5 * MINUTE_MS);
				}

				const alreadyCreated =
					error instanceof Prisma.PrismaClientKnownRequestError &&
					error.code === "P2002";

				if (!alreadyCreated) {
					console.error(`[runs] could not create ${slot.slotKey}`, error);
				}
			}
		}
	})().finally(() => {
		ensuring = null;
	});

	return ensuring;
};

const SWEEP_EVERY_MS = 20_000;
const SWEEP_BATCH = 3;
const SWEEP_RUN_TIMEOUT_MS = 12_000;

const globalForSweep = globalThis as unknown as {
	lastOnchainSweep?: number;
	/** When each Run may be swept again here, so stuck Runs cannot starve the rest. */
	sweepAgainAt?: Map<string, number>;
};

/** A Run the sweep worked on (settling, or failing) waits this long for its next turn. */
const SWEEP_SAME_RUN_AFTER_MS = 2 * MINUTE_MS;
/** A Run with nothing to do yet (live, or about to settle) is looked at again sooner. */
const SWEEP_IDLE_RUN_AFTER_MS = 30_000;

/**
 * Moves paid Runs forward on Solana without waiting for someone to open them:
 * cancels and refunds a Run too few paid into, settles a finished Run, and
 * delivers prizes and refunds. A few Runs at a time, newest first (a bell or
 * an end just passed); each Run waits its turn after being looked at, so
 * older ones come round too.
 */
export const sweepOnchainRuns = async () => {
	const now = Date.now();

	globalForSweep.sweepAgainAt ??= new Map();
	const sweepAgainAt = globalForSweep.sweepAgainAt;

	// Runs looked at moments ago wait their turn, so a few stuck Runs can
	// never starve new ones.
	for (const [id, at] of sweepAgainAt) {
		if (now >= at) sweepAgainAt.delete(id);
	}

	const bell = new Date(now);

	// Only Runs that may have on-chain work left: open after the bell (a paid
	// one may need cancelling; any one, settling once over), or settled or
	// cancelled with a prize or refund not yet delivered.
	const candidates = await db.run.findMany({
		where: {
			id: { notIn: [...sweepAgainAt.keys()] },
			onchainAddress: { not: null },
			startsAt: { lte: bell },
			endsAt: { gt: new Date(now - 3 * 24 * 60 * MINUTE_MS) },
			OR: [
				{
					onchainStatus: "OPEN",
					OR: [{ entryFeeLamports: { gt: 0n } }, { endsAt: { lte: bell } }],
				},
				{
					onchainStatus: "SETTLED",
					entries: { some: { prizeLamports: { gt: 0n }, payoutSig: null } },
				},
				{
					onchainStatus: "CANCELLED",
					entries: { some: { onchainEntry: true, payoutSig: null } },
				},
			],
		},
		orderBy: { startsAt: "desc" },
		select: { id: true },
		take: SWEEP_BATCH * 6,
	});

	let handled = 0;

	for (const { id } of candidates) {
		if (handled >= SWEEP_BATCH) break;

		sweepAgainAt.set(id, now + SWEEP_IDLE_RUN_AFTER_MS);

		const run = await loadRun(id);

		const unsettledButOver =
			run.onchainStatus === "OPEN" &&
			run.settledAt === null &&
			now >= run.endsAt.getTime() + run.tickSeconds * 1000 + 15_000;

		if (!unsettledButOver && !needsOnchainSync(run, now)) continue;

		handled++;
		sweepAgainAt.set(id, now + SWEEP_SAME_RUN_AFTER_MS);

		try {
			// The same path as opening the Run page: scores, settles and syncs.
			await withTimeout(
				getRunState(id, { userId: null }),
				SWEEP_RUN_TIMEOUT_MS,
			);
		} catch (error) {
			console.error(`[onchain] sweep could not move run ${id}`, {
				message: error instanceof Error ? error.message : "unknown",
			});
		}
	}

	return handled;
};

/**
 * Runs the sweep after the response is sent, at most every 20 seconds per
 * server. Never throws and never delays the page: a slow or unreachable
 * Solana only shows up in the logs. Two servers sweeping at once is safe: a
 * Run is synced under a database lock, and the program refuses a second
 * cancel, settle, claim or refund of the same thing.
 */
export const scheduleOnchainSweep = async () => {
	try {
		const now = Date.now();
		if (now - (globalForSweep.lastOnchainSweep ?? 0) < SWEEP_EVERY_MS) return;
		if (!(await onchainInfo())) return;

		globalForSweep.lastOnchainSweep = now;

		const run = () =>
			sweepOnchainRuns().catch((error) =>
				console.error("[onchain] sweep failed", {
					message: error instanceof Error ? error.message : "unknown",
				}),
			);

		try {
			after(run);
		} catch {
			// Outside a request (scripts, tests): just run it.
			void run();
		}
	} catch (error) {
		console.error("[onchain] could not schedule the sweep", {
			message: error instanceof Error ? error.message : "unknown",
		});
	}
};

export const listRuns = async (viewerUserId: string | null) => {
	await ensureScheduledRuns();
	await scheduleOnchainSweep();

	const now = Date.now();

	const runs = await db.run.findMany({
		where: {
			endsAt: { gt: new Date(now - 2 * 60 * MINUTE_MS) },
			OR: [
				{ format: { in: ["LOBBY", "SPRINT", "DAILY"] } },
				// Duels are private: only the two players see theirs.
				...(viewerUserId
					? [
							{
								format: "DUEL" as const,
								OR: [
									{ createdById: viewerUserId },
									{ entries: { some: { userId: viewerUserId } } },
								],
							},
						]
					: []),
			],
		},
		// The free Lobby of a slot comes before the paid one.
		orderBy: [{ startsAt: "asc" }, { entryFeeLamports: "asc" }],
		include: {
			_count: {
				select: { entries: { where: { isBot: false } }, tokens: true },
			},
			entries: {
				where: { userId: viewerUserId ?? "none" },
				select: { id: true },
			},
		},
	});

	return runs.map((run) => ({
		id: run.id,
		format: run.format,
		theme: run.theme,
		name: run.name,
		startsAt: run.startsAt,
		endsAt: run.endsAt,
		status: statusOf(run, now, true),
		players: run._count.entries,
		maxPlayers: run.maxPlayers,
		tokenCount: run._count.tokens,
		joined: run.entries.length > 0,
		/** Lamports as a string; "0" for a free Run. */
		entryFeeLamports: run.entryFeeLamports.toString(),
		entryFeeUsd: run.entryFeeUsd,
	}));
};

const loadRun = async (runId: string) => {
	const run = await db.run.findUnique({
		where: { id: runId },
		include: {
			tokens: true,
			entries: {
				include: { picks: { orderBy: { slot: "asc" } } },
				orderBy: { createdAt: "asc" },
			},
		},
	});

	if (!run) throw new RunError("Run not found", "NOT_FOUND");

	return run;
};

type TLoadedRun = Awaited<ReturnType<typeof loadRun>>;

const hasHuman = (run: TLoadedRun) => run.entries.some(({ isBot }) => !isBot);

/** What the browser needs to seal a squad or pay an entry fee. Null for an off-chain Run. */
const onchainSummary = async (run: {
	onchainAddress: string | null;
	entryFeeLamports: bigint;
	entryFeeUsd: number | null;
	boardHash: string | null;
	onchainCreateSig: string | null;
}) => {
	const info = run.onchainAddress ? await onchainInfo() : null;

	if (!info || !run.onchainAddress) return null;

	return {
		cluster: SOLANA_CLUSTER,
		programId: info.programId as string,
		runAddress: run.onchainAddress,
		/** Lamports as a string; "0" for a free Run. */
		entryFeeLamports: run.entryFeeLamports.toString(),
		staked: run.entryFeeLamports > 0n,
		entryFeeUsd: run.entryFeeUsd,
		boardHash: run.boardHash,
		createSig: run.onchainCreateSig,
	};
};

/** The board and settings of a Run. These never change after creation. */
export const getRunBoard = async (runId: string) => {
	// Someone landing on a shared Run link also moves overdue paid Runs along.
	await scheduleOnchainSweep();

	const run = await loadRun(runId);

	const isUnplayedPractice = run.format === "PRACTICE" && !hasHuman(run);

	return {
		id: run.id,
		format: run.format,
		theme: run.theme,
		name: run.name,
		// The hour a Time Machine run replays stays hidden until it has been played.
		startsAt: isUnplayedPractice ? null : run.startsAt,
		endsAt: isUnplayedPractice ? null : run.endsAt,
		tickSeconds: run.tickSeconds,
		maxPlayers: run.maxPlayers,
		heatBudget: run.heatBudget,
		dataSource: run.dataSource,
		onchain: await onchainSummary(run),
		tokens: run.tokens
			.map((token) => ({
				id: token.id,
				tokenAddress: token.tokenAddress,
				poolAddress: token.poolAddress,
				symbol: token.symbol,
				name: token.name,
				imageUrl: token.imageUrl,
				source: token.source,
				heat: token.heat,
				priceUsd: token.priceUsd,
				liquidityUsd: token.liquidityUsd,
				fdvUsd: token.fdvUsd,
				volume24hUsd: token.volume24hUsd,
				change1hPct: token.change1hPct,
				change24hPct: token.change24hPct,
				uniqueTraders1h: token.uniqueTraders1h,
				poolCreatedAt: token.poolCreatedAt,
			}))
			.sort((a, b) => b.heat - a.heat),
	};
};

/** Tops the room up with house bots once the bell has rung. Returns true when it added any. */
const ensureBots = async (run: TLoadedRun) => {
	if (run.botsFilledAt) return false;

	const claimed = await db.run.updateMany({
		where: { id: run.id, botsFilledAt: null },
		data: { botsFilledAt: new Date() },
	});

	if (claimed.count === 0) return false;

	// House bots never play for money. A paid Sprint still fills the room so the
	// leaderboard moves, but its bots hold no on-chain entry and win nothing.
	if (run.entryFeeLamports > 0n && run.format !== "SPRINT") return false;

	const missing = RUN_FORMAT_CONFIG[run.format].minSquads - run.entries.length;

	return addBots(run, missing);
};

const addBots = async (run: TLoadedRun, count: number) => {
	if (count <= 0) return false;

	const squads = draftBotSquads(
		run.tokens.map(({ id, heat }) => ({ id, heat })),
		count,
		run.id,
		run.heatBudget,
	);

	await db.$transaction(
		squads.map((squad) =>
			db.runEntry.create({
				data: {
					runId: run.id,
					isBot: true,
					displayName: squad.name,
					picks: {
						create: squad.picks.map((pick, slot) => ({
							runTokenId: pick.runTokenId,
							role: pick.role,
							slot,
						})),
					},
				},
			}),
		),
	);

	return squads.length > 0;
};

/** Scores a Run as of now from candles. */
const computeTimeline = async (
	run: TLoadedRun,
	scoreAtSec: number,
	fresh = false,
) => {
	const startsAt = toSec(run.startsAt);
	const endsAt = toSec(run.endsAt);
	const tick = run.tickSeconds;

	// Only ask for ticks that have fully finished.
	const lastTickEnd = Math.min(
		endsAt,
		startsAt + Math.floor((scoreAtSec - startsAt) / tick) * tick,
	);

	const fromSec = startsAt - LOOKBACK_TICKS * tick;

	let candles: Awaited<ReturnType<typeof getPoolCandles>>[];

	try {
		candles = await mapLimited(run.tokens, 8, (token) =>
			getPoolCandles(
				run.dataSource as TMarketSource,
				token.poolAddress,
				fromSec,
				Math.max(startsAt, lastTickEnd),
				tick,
				fresh,
			),
		);
	} catch (error) {
		console.error(`[runs] market data failed for run ${run.id}`, error);

		throw new RunError(
			"Market data is unavailable right now. Scores will update shortly.",
			"UNAVAILABLE",
		);
	}

	const timeline = scoreRun({
		startsAt,
		endsAt,
		now: scoreAtSec,
		tickSeconds: tick,
		tokens: run.tokens.map((token, index) => ({
			id: token.id,
			candles: candles[index] ?? [],
		})),
		entries: run.entries.map((entry) => ({
			id: entry.id,
			picks: entry.picks.map((pick) => ({
				id: pick.id,
				tokenId: pick.runTokenId,
				role: pick.role,
				fromTick: pick.fromTick,
				toTick: pick.toTick,
			})),
		})),
	});

	const moves: IMoveRecord[] = run.entries.flatMap((entry) =>
		entry.picks.flatMap((pick): IMoveRecord[] => [
			...(pick.endReason === "TAKE_PROFIT" && pick.toTick !== null
				? [
						{
							entryId: entry.id,
							tokenId: pick.runTokenId,
							tick: pick.toTick,
							type: "TAKE_PROFIT" as const,
						},
					]
				: []),
			...(pick.fromTick !== null
				? [
						{
							entryId: entry.id,
							tokenId: pick.runTokenId,
							tick: pick.fromTick,
							type: "SWAP" as const,
						},
					]
				: []),
		]),
	);

	return { timeline, events: buildRunEvents(timeline, moves) };
};

/** Saves the final result once. An ended Run is then served without market data. */
const settle = async (run: TLoadedRun, state: IFinalState) => {
	const claimed = await db.run.updateMany({
		where: { id: run.id, settledAt: null },
		data: {
			settledAt: new Date(),
			finalState: state as unknown as Prisma.InputJsonValue,
		},
	});

	if (claimed.count === 0) return;

	const ranks = rankAt(state.timeline.entries, state.timeline.tick);

	await db.$transaction(
		state.timeline.entries.map((entry) =>
			db.runEntry.update({
				where: { id: entry.id },
				data: { finalScore: entry.total, finalRank: ranks.get(entry.id) },
			}),
		),
	);
};

/**
 * Whether the Run's on-chain state may need to move forward: a staked Run that
 * nobody else joined, a result not yet recorded, or a prize or refund not yet
 * delivered. Decided from the database so a live Run does not read the chain on
 * every poll.
 */
const needsOnchainSync = (run: TLoadedRun, now: number) => {
	if (!run.onchainAddress) return false;

	const onchainPlayers = run.entries.filter(
		({ onchainEntry }) => onchainEntry,
	).length;

	switch (run.onchainStatus) {
		case "OPEN":
			return (
				(run.entryFeeLamports > 0n &&
					run.format !== "SPRINT" &&
					onchainPlayers < 2 &&
					now >= run.startsAt.getTime()) ||
				(run.settledAt !== null && now >= run.endsAt.getTime())
			);
		case "SETTLED":
			return run.entries.some(
				(entry) => (entry.prizeLamports ?? 0n) > 0n && !entry.payoutSig,
			);
		case "CANCELLED":
			return run.entries.some(
				(entry) => entry.onchainEntry && !entry.payoutSig,
			);
		default:
			return false;
	}
};

export interface IRunViewer {
	userId: string | null;
	/** Marks an anonymous Time Machine player's own squad. */
	entryId?: string;
}

/** Everything that changes during a Run: status, scores, leaderboard and feed. */
export const getRunState = async (runId: string, viewer: IRunViewer) => {
	let run = await loadRun(runId);

	const now = Date.now();
	const status = statusOf(run, now, hasHuman(run));

	const isMine = (entry: TLoadedRun["entries"][number]) =>
		!entry.isBot &&
		((viewer.userId !== null && entry.userId === viewer.userId) ||
			(run.format === "PRACTICE" && entry.id === viewer.entryId));

	const players = run.entries.filter(({ isBot }) => !isBot).length;

	const mineEntry = run.entries.find(isMine);

	const myOnchain = run.onchainAddress
		? {
				status: run.onchainStatus,
				/** True when the squad sealed on chain is the current one. */
				sealed: mineEntry?.commitment != null,
				/** The wallet already has an Entry on chain, so changes use update_squad. */
				joined: mineEntry?.onchainEntry ?? false,
				sealSig: mineEntry?.sealSig ?? null,
				prizeLamports: mineEntry?.prizeLamports?.toString() ?? null,
				payoutSig: mineEntry?.payoutSig ?? null,
				/** Why a cancelled Run was cancelled, for the banner. */
				cancelReason:
					run.onchainStatus !== "CANCELLED"
						? null
						: run.format !== "SPRINT" &&
								run.entries.filter(({ onchainEntry }) => onchainEntry).length <
									2
							? ("FEW_PLAYERS" as const)
							: ("MISSING_SQUAD" as const),
			}
		: null;

	if (status === "DRAFTING") {
		return {
			status,
			serverNow: now,
			players,
			mySquad:
				mineEntry?.picks.map(({ runTokenId, role }) => ({
					runTokenId,
					role,
				})) ?? null,
			myOnchain,
			live: null,
		};
	}

	if (needsOnchainSync(run, now)) {
		await syncOnchain(run.id);
		run = await loadRun(runId);
	}

	let state = run.finalState as unknown as IFinalState | null;
	let settled = state !== null;

	if (!state) {
		if (await ensureBots(run)) run = await loadRun(runId);

		const endsAt = toSec(run.endsAt);

		const scoreAt =
			run.format === "PRACTICE"
				? endsAt
				: Math.floor(now / 1000) - DATA_LAG_SECONDS;

		// Wait one extra tick after the end so the last candle is final, then
		// score once more on freshly fetched candles and save that as the result.
		const isFinal =
			run.format === "PRACTICE" || scoreAt >= endsAt + run.tickSeconds;

		state = await computeTimeline(run, scoreAt, isFinal);

		if (isFinal) {
			await settle(run, state);
			settled = true;

			if (run.onchainAddress) {
				await syncOnchain(run.id);
				run = await loadRun(runId);
			}
		}
	}

	const { timeline, events } = state;

	const ranks = rankAt(timeline.entries, timeline.tick);
	const previousRanks = rankAt(
		timeline.entries,
		Math.max(0, timeline.tick - 1),
	);

	const scored = new Map(timeline.entries.map((entry) => [entry.id, entry]));

	// Per-tick histories are only sent for small rooms; a big Daily sends totals.
	const sendHistories = run.entries.length <= 60;

	const entries = run.entries
		.flatMap((entry) => {
			const score = scored.get(entry.id);

			// A squad that arrived after the result was saved has no score.
			if (!score) return [];

			const points = new Map(score.picks.map((pick) => [pick.id, pick.points]));
			const mine = isMine(entry);

			return [
				{
					id: entry.id,
					name: entry.displayName,
					isBot: entry.isBot,
					isMe: mine,
					/** Prize recorded on chain for this squad, once the Run is settled. */
					prizeLamports:
						entry.prizeLamports && entry.prizeLamports > 0n
							? entry.prizeLamports.toString()
							: null,
					total: score.total,
					rank: ranks.get(entry.id) ?? 0,
					previousRank: previousRanks.get(entry.id) ?? 0,
					totals: sendHistories || mine ? score.totals : null,
					picks: entry.picks.map((pick) => ({
						id: pick.id,
						runTokenId: pick.runTokenId,
						role: pick.role,
						slot: pick.slot,
						points: points.get(pick.id) ?? 0,
						fromTick: pick.fromTick,
						toTick: pick.toTick,
						endReason: pick.endReason,
					})),
				},
			];
		})
		.sort((a, b) => a.rank - b.rank || b.total - a.total);

	const mineAfter = run.entries.find(isMine);

	return {
		status,
		serverNow: now,
		players,
		mySquad: null,
		myOnchain: myOnchain && {
			...myOnchain,
			status: run.onchainStatus,
			prizeLamports: mineAfter?.prizeLamports?.toString() ?? null,
			payoutSig: mineAfter?.payoutSig ?? null,
		},
		live: {
			startsAt: run.startsAt,
			endsAt: run.endsAt,
			tick: timeline.tick,
			totalTicks: timeline.totalTicks,
			tickSeconds: run.tickSeconds,
			settled,
			boardAvg: timeline.boardAvg,
			tokens: timeline.tokens.map((token) => ({
				id: token.id,
				pct: token.pct,
				ruggedAt: token.ruggedAt,
			})),
			entries,
			events: events.slice(0, 80),
		},
	};
};

type TDbUser = { id: string; userName: string | null; walletAddress: string };

/** Enters a Run with a squad, or replaces the squad while drafting is still open. */
export interface ISealInput {
	salt: string;
	signature: string;
}

/**
 * The seal columns to save with a squad. With a seal, checks the wallet's
 * transaction on chain. Without one, a staked Run is refused, and a free Run's
 * earlier seal is dropped if the squad changed.
 */
const sealFor = async (
	run: TLoadedRun,
	user: TDbUser,
	picks: TRunPickInput[],
	seal: ISealInput | undefined,
	existing: TLoadedRun["entries"][number] | undefined,
) => {
	if (seal) {
		if (!run.onchainAddress) {
			throw new RunError("This Run is not on Solana");
		}

		try {
			const commitment = await verifySeal({
				runId: run.id,
				wallet: user.walletAddress,
				picks,
				salt: seal.salt,
				signature: seal.signature,
			});

			return {
				commitment,
				salt: seal.salt,
				sealSig: seal.signature,
				onchainEntry: true,
			};
		} catch (error) {
			if (error instanceof SealError) throw new RunError(error.message);
			throw error;
		}
	}

	if (run.entryFeeLamports > 0n) {
		throw new RunError(
			"This Run has an entry fee. Approve the transaction in your wallet to lock in.",
		);
	}

	const unchanged =
		existing !== undefined &&
		existing.picks.length === picks.length &&
		existing.picks.every(
			(pick, slot) =>
				pick.runTokenId === picks[slot]?.runTokenId &&
				pick.role === picks[slot]?.role,
		);

	return unchanged ? {} : { commitment: null, salt: null };
};

export const joinRun = async (
	user: TDbUser,
	runId: string,
	picks: TRunPickInput[],
	seal?: ISealInput,
) => {
	const run = await loadRun(runId);

	if (run.format === "PRACTICE") {
		throw new RunError("Use the Time Machine to play this run");
	}

	const now = Date.now();

	// A paid squad sealed on chain before the bell can still be saved for a
	// minute after it (the wallet popup or the network was slow). The program
	// refuses JoinRun and UpdateSquad after the bell and the seal is checked
	// against that commitment, so this can only record a squad sealed in time.
	const lateSeal =
		seal !== undefined &&
		run.entryFeeLamports > 0n &&
		now >= run.startsAt.getTime() &&
		now < run.startsAt.getTime() + LATE_SEAL_SAVE_MS &&
		now < run.endsAt.getTime();

	if (statusOf(run, now, true) !== "DRAFTING" && !lateSeal) {
		throw new RunError("The bell has rung. Squads are locked.");
	}

	const problem = validateSquad(
		picks,
		new Map(run.tokens.map(({ id, heat }) => [id, heat])),
		run.heatBudget,
	);

	if (problem) throw new RunError(problem);

	const existing = run.entries.find(({ userId }) => userId === user.id);

	const humans = run.entries.filter(({ isBot }) => !isBot).length;

	if (!existing && humans >= run.maxPlayers) {
		throw new RunError("This run is full");
	}

	const pickRows = picks.map((pick, slot) => ({
		runTokenId: pick.runTokenId,
		role: pick.role,
		slot,
	}));

	const sealData = await sealFor(run, user, picks, seal, existing);

	const entry = await db.$transaction(async (tx) => {
		if (existing) {
			await tx.runPick.deleteMany({ where: { entryId: existing.id } });

			return tx.runEntry.update({
				where: { id: existing.id },
				data: { picks: { create: pickRows }, ...sealData },
			});
		}

		return tx.runEntry.create({
			data: {
				runId: run.id,
				userId: user.id,
				displayName: displayNameOf(user),
				picks: { create: pickRows },
				...sealData,
			},
		});
	});

	return { entryId: entry.id };
};

/** The live Run, the player's squad, and the tick a move made now takes effect at. */
const loadLiveEntry = async (user: TDbUser, runId: string) => {
	const run = await loadRun(runId);

	const now = Date.now();

	if (run.format === "PRACTICE" || statusOf(run, now, true) !== "LIVE") {
		throw new RunError("Moves can only be made while the run is live");
	}

	const entry = run.entries.find(({ userId }) => userId === user.id);

	if (!entry) throw new RunError("You are not in this run", "FORBIDDEN");

	const totalTicks = Math.floor(
		(run.endsAt.getTime() - run.startsAt.getTime()) / (run.tickSeconds * 1000),
	);

	// A move lands at the end of the current tick, at a price nobody has seen
	// yet, so it cannot be timed against a price that already happened.
	const effectiveTick =
		Math.floor((now - run.startsAt.getTime()) / (run.tickSeconds * 1000)) + 1;

	if (effectiveTick >= totalTicks) {
		throw new RunError("Too late: the run is about to end");
	}

	return { run, entry, effectiveTick };
};

/** Take Profit: freezes one token's points. Once per Run. */
export const takeProfit = async (
	user: TDbUser,
	runId: string,
	pickId: string,
) => {
	const { entry, effectiveTick } = await loadLiveEntry(user, runId);

	if (entry.picks.some(({ endReason }) => endReason === "TAKE_PROFIT")) {
		throw new RunError("You have already used Take Profit in this run");
	}

	const pick = entry.picks.find(({ id }) => id === pickId);

	if (!pick || pick.toTick !== null) {
		throw new RunError("That token is no longer scoring");
	}

	const updated = await db.runPick.updateMany({
		where: { id: pick.id, toTick: null },
		data: { toTick: effectiveTick, endReason: "TAKE_PROFIT" },
	});

	if (updated.count === 0)
		throw new RunError("That token is no longer scoring");

	return { effectiveTick };
};

/** Swap: replaces one token with another from the board. Once per Run. */
export const swapPick = async (
	user: TDbUser,
	runId: string,
	pickId: string,
	runTokenId: string,
) => {
	const { run, entry, effectiveTick } = await loadLiveEntry(user, runId);

	if (entry.picks.some(({ fromTick }) => fromTick !== null)) {
		throw new RunError("You have already used your Swap in this run");
	}

	const out = entry.picks.find(({ id }) => id === pickId);

	if (!out || out.toTick !== null) {
		throw new RunError("That token is no longer scoring");
	}

	const heat = new Map(run.tokens.map(({ id, heat }) => [id, heat]));

	const incoming = heat.get(runTokenId);

	if (incoming === undefined)
		throw new RunError("That token is not on this board");

	if (entry.picks.some((pick) => pick.runTokenId === runTokenId)) {
		throw new RunError("That token is already in your squad");
	}

	const squadHeatAfter =
		entry.picks.reduce(
			(sum, pick) => sum + (heat.get(pick.runTokenId) ?? 0),
			0,
		) -
		(heat.get(out.runTokenId) ?? 0) +
		incoming;

	if (squadHeatAfter > run.heatBudget) {
		throw new RunError(
			`That swap puts your squad ${squadHeatAfter - run.heatBudget} heat over budget`,
		);
	}

	await db.$transaction(async (tx) => {
		const closed = await tx.runPick.updateMany({
			where: { id: out.id, toTick: null },
			data: { toTick: effectiveTick, endReason: "SWAPPED_OUT" },
		});

		if (closed.count === 0)
			throw new RunError("That token is no longer scoring");

		await tx.runPick.create({
			data: {
				entryId: entry.id,
				runTokenId,
				role: out.role,
				slot: out.slot,
				fromTick: effectiveTick,
			},
		});
	});

	return { effectiveTick };
};

/** Creates a 1v1 Run. The bell rings five minutes later; share the link before then. */
export const createDuel = async (user: TDbUser, stakeLamports = 0n) => {
	if (stakeLamports > 0n && !(await onchainInfo())) {
		throw new RunError(
			"Staked Duels are not available right now. Play a free one.",
			"UNAVAILABLE",
		);
	}

	const bell = Math.ceil((Date.now() + 5 * MINUTE_MS) / MINUTE_MS) * MINUTE_MS;

	const run = await createRun({
		format: "DUEL",
		name: `${displayNameOf(user)}'s Duel`,
		startsAt: new Date(bell),
		createdById: user.id,
		entryFeeLamports: stakeLamports,
	});

	return { runId: run.id };
};

/**
 * A free 10-minute Run anyone can start, so nobody waits up to 30 minutes for
 * a Lobby bell. If a Sprint is still drafting with time to join, everyone is
 * sent there instead, so players share a room and boards are not built on
 * every click. House squads fill the room at the bell.
 */
/** A Sprint's entry fee: 0.01 devnet SOL, small enough for one free top-up. */
export const SPRINT_ENTRY_FEE_LAMPORTS = 10_000_000n;

export const startSprint = async () => {
	const now = Date.now();

	const open = await db.run.findFirst({
		where: {
			format: "SPRINT",
			startsAt: { gt: new Date(now + 45_000) },
		},
		orderBy: { startsAt: "asc" },
		select: { id: true },
	});

	if (open) return { runId: open.id };

	const bell =
		Math.ceil((now + SPRINT_DRAFT_MINUTES * MINUTE_MS) / MINUTE_MS) * MINUTE_MS;

	// With on-chain Runs on, a Sprint is paid (a small fixed fee); without
	// them, or if Solana cannot be reached, it opens free, as before.
	const paid = (await onchainInfo()) !== null;

	const run = await createRun({
		format: "SPRINT",
		entryFeeLamports: paid ? SPRINT_ENTRY_FEE_LAMPORTS : 0n,
		ifStakeFails: "free",
		// The theme of the Lobby slot playing now, so a Sprint feels like it.
		theme: lobbyThemeAt(now),
		name: (theme) => `${RUN_THEME_CONFIG[theme].label} Sprint`,
		startsAt: new Date(bell),
		// One Sprint per bell minute, even if two people click at once.
		slotKey: `SPRINT:${new Date(bell).toISOString().slice(0, 16)}`,
	}).catch(async (error) => {
		const taken =
			error instanceof Prisma.PrismaClientKnownRequestError &&
			error.code === "P2002";

		if (!taken) throw error;

		return db.run.findUniqueOrThrow({
			where: {
				slotKey: `SPRINT:${new Date(bell).toISOString().slice(0, 16)}`,
			},
		});
	});

	return { runId: run.id };
};

/** Whether staked Duels can be offered: on-chain features are configured. */
export const onchainAvailable = async () => (await onchainInfo()) !== null;

export type TClaimResult = {
	state: "PAID" | "REFUNDED" | "NO_PRIZE" | "PENDING";
	/** The house's payout or refund transaction; null when the player claimed it themselves. */
	signature: string | null;
	lamports: string | null;
};

const CLAIM_WAIT_MS = 25_000;

/**
 * Sends the viewer's prize or refund now, instead of waiting for the sweep:
 * scores, settles and pays exactly as the sweep and the Run page do, under
 * the same database lock. The house signs and pays the fee; the player signs
 * nothing. Safe to call twice or while the sweep runs: the program refuses a
 * second claim or refund, and an entry already paid is reported as paid.
 */
export const claimPayout = async (
	user: TDbUser,
	runId: string,
): Promise<TClaimResult> => {
	const run = await loadRun(runId);
	const mine = run.entries.find(({ userId }) => userId === user.id);

	if (!run.onchainAddress || run.entryFeeLamports === 0n) {
		throw new RunError("This is a free Run: points only, nothing to claim.");
	}

	if (!mine?.onchainEntry) {
		throw new RunError("You did not pay into this Run.", "FORBIDDEN");
	}

	// Before the end, only a Run due to be cancelled (or already cancelled) has
	// anything to send.
	if (
		Date.now() < run.endsAt.getTime() &&
		run.onchainStatus !== "CANCELLED" &&
		!needsOnchainSync(run, Date.now())
	) {
		throw new RunError("The Run is not over yet.");
	}

	const deadline = Date.now() + CLAIM_WAIT_MS;

	for (;;) {
		try {
			// Moves the Run on Solana (settle, then pay or refund) when it needs it.
			await getRunState(runId, { userId: user.id });
		} catch (error) {
			if (!(error instanceof RunError)) throw error;
		}

		const [now, entry] = await Promise.all([
			db.run.findUniqueOrThrow({
				where: { id: runId },
				select: { onchainStatus: true },
			}),
			db.runEntry.findUniqueOrThrow({
				where: { id: mine.id },
				select: { payoutSig: true, prizeLamports: true },
			}),
		]);

		const refund = now.onchainStatus === "CANCELLED";
		const lamports = refund
			? run.entryFeeLamports.toString()
			: (entry.prizeLamports?.toString() ?? null);

		if (entry.payoutSig) {
			return {
				state: refund ? "REFUNDED" : "PAID",
				signature:
					entry.payoutSig === "claimed-by-player" ? null : entry.payoutSig,
				lamports,
			};
		}

		if (
			now.onchainStatus === "SETTLED" &&
			!((entry.prizeLamports ?? 0n) > 0n)
		) {
			return { state: "NO_PRIZE", signature: null, lamports: null };
		}

		// Not settled on chain yet, or the sweep holds the lock: look again shortly.
		if (Date.now() >= deadline) {
			return { state: "PENDING", signature: null, lamports };
		}

		await new Promise((resolve) => setTimeout(resolve, 2000));
	}
};

/**
 * Everything needed to check a Run against Solana by hand: the hashes, the
 * exact text each one covers, and the transactions. Salts stay hidden until
 * the bell, except the viewer's own.
 */
export const getRunVerify = async (
	runId: string,
	viewerUserId: string | null,
) => {
	const run = await loadRun(runId);

	const summary = await onchainSummary(run);
	if (!summary) return null;

	const users = await db.user.findMany({
		where: {
			id: {
				in: run.entries.flatMap(({ userId }) => (userId ? [userId] : [])),
			},
		},
		select: { id: true, walletAddress: true },
	});
	const walletOf = new Map(
		users.map(({ id, walletAddress }) => [id, walletAddress]),
	);

	const bellRang = Date.now() >= run.startsAt.getTime();

	const wallet = (entry: TLoadedRun["entries"][number]) =>
		entry.isBot
			? "bot"
			: ((entry.userId && walletOf.get(entry.userId)) ?? "anonymous");

	const resultText = run.resultHash
		? resultPreimage({
				runId: run.id,
				entries: run.entries.map((entry) => ({
					entryId: entry.id,
					wallet: wallet(entry),
					rank: entry.finalRank ?? 0,
					score: entry.finalScore ?? 0,
					prize: entry.prizeLamports ?? 0n,
				})),
			})
		: null;

	return {
		...summary,
		status: run.onchainStatus,
		boardPreimage: boardPreimage({
			runId: run.id,
			format: run.format,
			startsAt: run.startsAt,
			endsAt: run.endsAt,
			heatBudget: run.heatBudget,
			tokens: run.tokens,
		}),
		resultHash: run.resultHash,
		resultPreimage: resultText,
		settleSig: run.onchainSettleSig,
		entries: run.entries
			.filter((entry) => entry.onchainEntry)
			.map((entry) => {
				const isMe = viewerUserId !== null && entry.userId === viewerUserId;
				const reveal = (bellRang || isMe) && entry.commitment && entry.salt;

				return {
					name: entry.displayName,
					isMe,
					wallet: wallet(entry),
					commitment: entry.commitment,
					sealSig: entry.sealSig,
					salt: reveal ? entry.salt : null,
					squadPreimage: reveal
						? squadPreimage({
								runId: run.id,
								player: wallet(entry),
								picks: entry.picks
									.filter(({ fromTick }) => fromTick === null)
									.map(({ runTokenId, role }) => ({ runTokenId, role })),
								salt: entry.salt ?? "",
							})
						: null,
					prizeLamports: entry.prizeLamports?.toString() ?? null,
					payoutSig: entry.payoutSig,
				};
			}),
	};
};

const globalForRuns = globalThis as unknown as {
	practiceStarts: number[] | undefined;
};

/** Time Machine is open to everyone, so it is capped to keep API usage bounded. */
const PRACTICE_PER_MINUTE = 20;

/** Creates a Time Machine run: today's board, replaying a hidden hour from the last two days. */
export const createPractice = async () => {
	const now = Date.now();

	const recent = (globalForRuns.practiceStarts ?? []).filter(
		(startedAt) => startedAt > now - MINUTE_MS,
	);

	if (recent.length >= PRACTICE_PER_MINUTE) {
		throw new RunError(
			"The Time Machine is busy. Try again in a minute.",
			"UNAVAILABLE",
		);
	}

	globalForRuns.practiceStarts = [...recent, now];

	const durationMs = RUN_FORMAT_CONFIG.PRACTICE.durationMinutes * MINUTE_MS;

	// Somewhere between two hours ago and the edge of the window.
	const earliest = now - PRACTICE_WINDOW_HOURS * 60 * MINUTE_MS;
	const latest = now - 2 * 60 * MINUTE_MS - durationMs;

	const start =
		Math.floor((earliest + Math.random() * (latest - earliest)) / MINUTE_MS) *
		MINUTE_MS;

	const run = await createRun({
		format: "PRACTICE",
		name: "Time Machine",
		startsAt: new Date(start),
		// Every token needs price history covering the replayed hour.
		minPoolAgeHours: PRACTICE_WINDOW_HOURS + 2,
	});

	return { runId: run.id };
};

/** Locks a squad into a Time Machine run and fills the room with house bots. */
export const playPractice = async (runId: string, picks: TRunPickInput[]) => {
	const run = await loadRun(runId);

	if (run.format !== "PRACTICE")
		throw new RunError("This is not a Time Machine run");

	if (hasHuman(run))
		throw new RunError("This Time Machine run has already been played");

	const problem = validateSquad(
		picks,
		new Map(run.tokens.map(({ id, heat }) => [id, heat])),
		run.heatBudget,
	);

	if (problem) throw new RunError(problem);

	const claimed = await db.run.updateMany({
		where: { id: run.id, botsFilledAt: null },
		data: { botsFilledAt: new Date() },
	});

	if (claimed.count === 0) {
		throw new RunError("This Time Machine run has already been played");
	}

	const entry = await db.runEntry.create({
		data: {
			runId: run.id,
			displayName: "You",
			picks: {
				create: picks.map((pick, slot) => ({
					runTokenId: pick.runTokenId,
					role: pick.role,
					slot,
				})),
			},
		},
	});

	await addBots(run, PRACTICE_BOTS);

	return { entryId: entry.id };
};

/**
 * A paid Run's pool: read from the Run account on Solana, or counted from the
 * database when the chain cannot be reached. Null for a free Run.
 */
export const getRunPool = async (runId: string) => {
	const run = await db.run.findUnique({
		where: { id: runId },
		select: {
			entryFeeLamports: true,
			onchainAddress: true,
			_count: { select: { entries: { where: { onchainEntry: true } } } },
		},
	});

	if (!run) throw new RunError("Run not found", "NOT_FOUND");
	if (run.entryFeeLamports <= 0n || !run.onchainAddress) return null;

	let pool = run.entryFeeLamports * BigInt(run._count.entries);
	let paidPlayers = run._count.entries;
	let source: "chain" | "database" = "database";

	try {
		const chain = await withTimeout(readOnchainRun(runId), 5_000);

		if (chain) {
			pool = chain.pool;
			paidPlayers = chain.playerCount;
			source = "chain";
		}
	} catch {
		// The database count is a fine stand-in for a moment.
	}

	const prizePool =
		(pool * BigInt(RUN_REWARD_CONFIG.prizePoolPercentage)) / 100n;

	return {
		poolLamports: pool.toString(),
		prizePoolLamports: prizePool.toString(),
		paidPlayers,
		source,
	};
};
