import "server-only";

import { address } from "@solana/kit";
import {
	boardPreimage,
	resultPreimage,
	sha256,
	splitPrizes,
	squadCommitment,
	toHex,
} from "~/onchain/hashes";
import {
	cancelRunInstruction,
	claimPrizeInstruction,
	createRunInstruction,
	findRunAddress,
	refundInstruction,
	settleRunInstruction,
} from "~/onchain/program";
import {
	confirmSignature,
	fetchEntry,
	fetchRun,
	fetchRunEntries,
	sendInstructions,
} from "~/onchain/send";
import { db } from "~/server/db";
import { getHouse, readConfig } from "./house";

/** A friendly problem with a seal, shown to the player. */
export class SealError extends Error {}

const MINUTE_MS = 60_000;

/**
 * How long after the bell joinRun still accepts a squad whose seal was
 * confirmed on chain before the bell. Safe: the program refuses JoinRun and
 * UpdateSquad once the bell has rung, and verifySeal checks the squad against
 * that commitment, so a late save can only record a squad sealed in time.
 */
export const LATE_SEAL_SAVE_MS = MINUTE_MS;

/** After the late-save window plus a slow seal check, a payer the game has not seen is unknown. */
const UNKNOWN_PAYER_AFTER_MS = 2 * MINUTE_MS;

const loadForBoard = (runId: string) =>
	db.run.findUniqueOrThrow({
		where: { id: runId },
		include: { tokens: true },
	});

export const boardPreimageOf = (
	run: Awaited<ReturnType<typeof loadForBoard>>,
) =>
	boardPreimage({
		runId: run.id,
		format: run.format,
		startsAt: run.startsAt,
		endsAt: run.endsAt,
		heatBudget: run.heatBudget,
		tokens: run.tokens,
	});

/**
 * Creates the Run's account on Solana and records its board hash. Throws on
 * failure; callers decide whether that matters (it does for a staked Run).
 * Returns false when on-chain features are off.
 */
export const anchorRun = async (runId: string) => {
	const house = await getHouse();
	if (!house) return false;

	const run = await loadForBoard(runId);
	if (run.onchainAddress) return true;

	const boardHash = await sha256(boardPreimageOf(run));

	const signature = await sendInstructions(house.rpc, house.signer, [
		await createRunInstruction({
			programId: house.programId,
			admin: house.signer.address,
			runId: run.id,
			boardHash,
			startsAt: run.startsAt,
			endsAt: run.endsAt,
			entryFeeLamports: run.entryFeeLamports,
			maxPlayers: run.maxPlayers,
		}),
	]);

	await db.run.update({
		where: { id: run.id },
		data: {
			onchainAddress: await findRunAddress(house.programId, run.id),
			onchainStatus: "OPEN",
			boardHash: toHex(boardHash),
			onchainCreateSig: signature,
		},
	});

	return true;
};

/**
 * Checks a player's join or update transaction: it landed, and the wallet's
 * Entry account on chain now holds the commitment to exactly these picks.
 * Returns the commitment (hex).
 */
export const verifySeal = async (args: {
	runId: string;
	wallet: string;
	picks: { runTokenId: string; role: string }[];
	salt: string;
	signature: string;
}) => {
	const house = await getHouse();
	if (!house) throw new SealError("Solana features are switched off");

	if (!/^[0-9a-f]{64}$/.test(args.salt)) throw new SealError("Bad seal");

	try {
		await confirmSignature(
			house.rpc,
			args.signature as Parameters<typeof confirmSignature>[1],
			30_000,
		);
	} catch {
		throw new SealError(
			"Your Solana transaction did not go through. Nothing was charged; try again.",
		);
	}

	const commitment = await squadCommitment({
		runId: args.runId,
		player: args.wallet,
		picks: args.picks,
		salt: args.salt,
	});

	const entry = await fetchEntry(
		house.rpc,
		house.programId,
		args.runId,
		address(args.wallet),
	);

	if (!entry || toHex(new Uint8Array(entry.commitment)) !== toHex(commitment)) {
		throw new SealError(
			"The squad sealed on Solana does not match this squad. Lock it in again.",
		);
	}

	return toHex(commitment);
};

const loadForSync = (runId: string) =>
	db.run.findUniqueOrThrow({
		where: { id: runId },
		include: {
			entries: {
				include: { user: { select: { walletAddress: true } } },
				orderBy: { createdAt: "asc" },
			},
		},
	});

type TSyncRun = Awaited<ReturnType<typeof loadForSync>>;

const walletOf = (entry: TSyncRun["entries"][number]) =>
	entry.isBot ? "bot" : (entry.user?.walletAddress ?? "anonymous");

/** Players who joined on chain, in finishing order. */
const rankedOnchainPlayers = (run: TSyncRun) =>
	run.entries
		.filter((entry) => !entry.isBot && entry.onchainEntry && entry.user)
		.sort(
			(a, b) =>
				(a.finalRank ?? Number.MAX_SAFE_INTEGER) -
					(b.finalRank ?? Number.MAX_SAFE_INTEGER) ||
				a.createdAt.getTime() - b.createdAt.getTime(),
		);

/**
 * Moves a Run's on-chain state forward to match the game: cancels a staked Run
 * that nobody else joined, settles a finished Run, and delivers prizes or
 * refunds. Safe to call often; does nothing when there is nothing to do or
 * another request is already on it.
 */
export const syncRun = async (runId: string) => {
	const house = await getHouse();
	if (!house) return;

	const now = new Date();

	const claimed = await db.run.updateMany({
		where: {
			id: runId,
			onchainAddress: { not: null },
			OR: [
				{ onchainSyncAt: null },
				{ onchainSyncAt: { lt: new Date(now.getTime() - 2 * MINUTE_MS) } },
			],
		},
		data: { onchainSyncAt: now },
	});

	if (claimed.count === 0) return;

	try {
		let run = await loadForSync(runId);
		const staked = run.entryFeeLamports > 0n;

		const chain = await fetchRun(house.rpc, house.programId, run.id);
		if (!chain) return;

		if (chain.status !== run.onchainStatus) {
			await db.run.update({
				where: { id: run.id },
				data: { onchainStatus: chain.status },
			});
		}

		if (chain.status === "OPEN") {
			const bellRang = now >= run.startsAt;

			const knownPayers = run.entries.filter(
				(entry) => !entry.isBot && entry.onchainEntry,
			).length;

			// Someone paid on chain but their squad has not reached the game.
			const unknownPayer =
				staked && bellRang && chain.playerCount > knownPayers;

			// A JoinRun that confirmed just before the bell may still be saving
			// (wallet popup, slow network): joinRun accepts it for
			// LATE_SEAL_SAVE_MS after the bell. Until that window and the seal
			// check have passed, do nothing and look again later.
			if (
				unknownPayer &&
				now.getTime() < run.startsAt.getTime() + UNKNOWN_PAYER_AFTER_MS
			) {
				return;
			}

			// Still missing after that: they cannot be ranked, so nobody is
			// settled against them. The Run is cancelled and every fee refunded.
			if (unknownPayer) {
				console.error(
					`[onchain] run ${run.id}: ${chain.playerCount} paid on chain, ${knownPayers} in the game; cancelling and refunding`,
				);
			}

			// A Sprint never cancels for having few players: it settles even with
			// one payer (or none).
			if (
				unknownPayer ||
				(staked && bellRang && chain.playerCount < 2 && run.format !== "SPRINT")
			) {
				await sendInstructions(house.rpc, house.signer, [
					await cancelRunInstruction({
						programId: house.programId,
						runId: run.id,
						authority: house.signer.address,
					}),
				]);
				await db.run.update({
					where: { id: run.id },
					data: { onchainStatus: "CANCELLED" },
				});
			} else if (run.settledAt && now >= run.endsAt) {
				await settle(run, chain.pool, chain.feeBps);
			}

			run = await loadForSync(runId);
		}

		await deliverPayouts(run);
	} catch (error) {
		console.error(`[onchain] could not sync run ${runId}`, {
			message: error instanceof Error ? error.message : "unknown",
		});
	} finally {
		await db.run.update({
			where: { id: runId },
			data: { onchainSyncAt: null },
		});
	}
};

const settle = async (run: TSyncRun, pool: bigint, feeBps: number) => {
	const house = await getHouse();
	if (!house) return;

	const config = await readConfig(house);

	const prizes =
		run.entryFeeLamports > 0n
			? splitPrizes(pool, feeBps, rankedOnchainPlayers(run), {
					soloTakesAll: run.format === "SPRINT",
				})
			: [];

	const prizeOf = new Map(
		prizes.map(({ player, lamports }) => [player.id, lamports]),
	);

	const preimage = resultPreimage({
		runId: run.id,
		entries: run.entries.map((entry) => ({
			entryId: entry.id,
			wallet: walletOf(entry),
			rank: entry.finalRank ?? 0,
			score: entry.finalScore ?? 0,
			prize: prizeOf.get(entry.id) ?? 0n,
		})),
	});

	const resultHash = await sha256(preimage);

	const signature = await sendInstructions(house.rpc, house.signer, [
		await settleRunInstruction({
			programId: house.programId,
			admin: house.signer.address,
			treasury: config.treasury,
			runId: run.id,
			resultHash,
			prizes: prizes.map(({ player, lamports }) => ({
				player: address(player.user?.walletAddress ?? ""),
				lamports,
			})),
		}),
	]);

	await db.$transaction([
		db.run.update({
			where: { id: run.id },
			data: {
				onchainStatus: "SETTLED",
				resultHash: toHex(resultHash),
				onchainSettleSig: signature,
			},
		}),
		...prizes.map(({ player, lamports }) =>
			db.runEntry.update({
				where: { id: player.id },
				data: { prizeLamports: lamports },
			}),
		),
	]);
};

/**
 * The house sends each prize and refund itself, so a player new to crypto gets
 * paid without signing anything. The program only lets these lamports go to
 * the wallet that joined.
 *
 * Works from the Entry accounts on chain, not only from the database, so a
 * player whose payment landed but whose squad failed to save is still refunded
 * or paid.
 */
const deliverPayouts = async (run: TSyncRun) => {
	const house = await getHouse();
	if (!house) return;

	const settled = run.onchainStatus === "SETTLED";
	const cancelled = run.onchainStatus === "CANCELLED";
	if (!settled && !cancelled) return;

	// Bounded: if the RPC is slow or rate-limited, the next pass retries.
	const onchain = await Promise.race([
		fetchRunEntries(house.rpc, house.programId, run.id, 3),
		new Promise<never>((_, reject) =>
			setTimeout(() => reject(new Error("reading entries timed out")), 10_000),
		),
	]);

	const byWallet = new Map(
		run.entries.flatMap((entry) =>
			entry.user ? [[entry.user.walletAddress, entry] as const] : [],
		),
	);

	const sent = new Map<string, string>();

	for (const entry of onchain) {
		// A cancelled Run's open Entry is refunded (refund closes it); a settled
		// Run's unclaimed prize is paid.
		const due = cancelled || (entry.prize > 0n && !entry.claimed);
		if (!due) continue;

		const player = entry.player;
		const signature = await sendInstructions(house.rpc, house.signer, [
			cancelled
				? await refundInstruction({
						programId: house.programId,
						runId: run.id,
						player,
					})
				: await claimPrizeInstruction({
						programId: house.programId,
						runId: run.id,
						player,
					}),
		]);
		sent.set(player, signature);
	}

	// Record what happened against the players the game knows about.
	for (const [wallet, entry] of byWallet) {
		if (entry.payoutSig) continue;

		const signature = sent.get(wallet);
		const owed = settled
			? (entry.prizeLamports ?? 0n) > 0n
			: entry.onchainEntry;

		if (!signature && !owed) continue;

		await db.runEntry.update({
			where: { id: entry.id },
			// Nothing sent now but nothing left on chain: the player already
			// collected it themself.
			data: { payoutSig: signature ?? "claimed-by-player" },
		});
	}
};

/** The house wallet's address and the program, for display. Null when off. */
export const onchainInfo = async () => {
	const house = await getHouse();
	return house
		? { programId: house.programId, house: house.signer.address }
		: null;
};

/** The Run's account on Solana, or null when on-chain features are off. */
export const readOnchainRun = async (runId: string) => {
	const house = await getHouse();
	if (!house) return null;

	return fetchRun(house.rpc, house.programId, runId);
};

/** Whether a wallet already has an Entry (has paid, for a staked Run) in a Run on Solana. */
export const hasOnchainEntry = async (runId: string, wallet: string) => {
	const house = await getHouse();
	if (!house) return false;

	return (
		(await fetchEntry(house.rpc, house.programId, runId, address(wallet))) !==
		null
	);
};
