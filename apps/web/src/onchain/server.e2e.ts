/**
 * Drives the real Run service against Postgres and a local validator: staked
 * Duel creation, sealed joins, settlement with automatic prize delivery, a
 * cancelled Run with automatic refund, and an optional seal on a free Run.
 *
 * Run through onchain/scripts/server-e2e.sh, which sets everything up.
 */
import { readFileSync } from "node:fs";
import {
	address,
	createKeyPairSignerFromBytes,
	createSolanaRpc,
	generateKeyPairSigner,
	type KeyPairSigner,
	lamports,
} from "@solana/kit";
import {
	createDuel,
	getRunBoard,
	getRunState,
	getRunVerify,
	joinRun,
	RunError,
} from "~/server/api/services/run.service";
import { db } from "~/server/db";
import { anchorRun } from "~/server/onchain/runs";
import { randomSalt, sha256, squadCommitment, toHex } from "./hashes";
import {
	initializeInstruction,
	joinRunInstruction,
	updateSquadInstruction,
} from "./program";
import { confirmSignature, fetchRun, sendInstructions } from "./send";

const rpc = createSolanaRpc(process.env.ONCHAIN_RPC_URL ?? "");
const programId = address(process.env.ONCHAIN_PROGRAM_ID ?? "");
const SOL = 1_000_000_000n;

const check = (condition: unknown, message: string) => {
	if (!condition) throw new Error(`FAILED: ${message}`);
	console.log(`  ok - ${message}`);
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fund = async (who: string) =>
	confirmSignature(
		rpc,
		await rpc.requestAirdrop(address(who), lamports(5n * SOL)).send(),
	);

const balance = async (who: string) =>
	(await rpc.getBalance(address(who), { commitment: "confirmed" }).send())
		.value;

const expectRunError = async (action: () => Promise<unknown>, what: string) => {
	try {
		await action();
	} catch (error) {
		check(error instanceof RunError, `${what} (${(error as Error).message})`);
		return;
	}
	throw new Error(`FAILED: ${what} did not fail`);
};

interface IPlayer {
	signer: KeyPairSigner;
	user: { id: string; userName: string | null; walletAddress: string };
}

const makePlayer = async (name: string): Promise<IPlayer> => {
	const signer = await generateKeyPairSigner();
	await fund(signer.address);
	const user = await db.user.create({
		data: {
			privyId: `test-${name}-${signer.address}`,
			walletAddress: signer.address,
			userName: `${name}-${signer.address.slice(0, 4)}`,
		},
	});
	return { signer, user };
};

const squadFor = async (runId: string, offset = 0) => {
	const board = await getRunBoard(runId);
	const cheapest = [...board.tokens].sort((a, b) => a.heat - b.heat);
	const five = [...cheapest.slice(offset, offset + 5)];
	return five.map((token, index) => ({
		runTokenId: token.id,
		role: (index === 0 ? "CAPTAIN" : index === 1 ? "SHORT" : "NONE") as
			| "CAPTAIN"
			| "SHORT"
			| "NONE",
	}));
};

/** What the browser does at lock-in: seal on chain, then tell the server. */
const sealAndJoin = async (
	player: IPlayer,
	runId: string,
	picks: Awaited<ReturnType<typeof squadFor>>,
	update = false,
) => {
	const salt = randomSalt();
	const commitment = await squadCommitment({
		runId,
		player: player.signer.address,
		picks,
		salt,
	});
	const build = update ? updateSquadInstruction : joinRunInstruction;
	const signature = await sendInstructions(rpc, player.signer, [
		await build({
			programId,
			runId,
			player: player.signer.address,
			commitment,
		}),
	]);
	return joinRun(player.user, runId, picks, { salt, signature });
};

/** A Run whose bell is seconds away, so the test does not wait 20 minutes. */
const quickRun = async (feeLamports: bigint, source: string) => {
	const template = await db.run.findUniqueOrThrow({
		where: { id: source },
		include: { tokens: true },
	});
	const startsAt = new Date(Math.ceil((Date.now() + 25_000) / 1000) * 1000);
	const run = await db.run.create({
		data: {
			format: "DUEL",
			name: "Quick test Run",
			draftOpensAt: new Date(),
			startsAt,
			endsAt: new Date(startsAt.getTime() + 60_000),
			tickSeconds: 60,
			maxPlayers: 10,
			dataSource: template.dataSource,
			entryFeeLamports: feeLamports,
			tokens: {
				create: template.tokens.map(({ id, runId, ...token }) => token),
			},
		},
	});
	check(await anchorRun(run.id), "a Run can be recorded on chain");
	return run;
};

const waitUntil = async (date: Date, marginMs = 2000) => {
	const ms = date.getTime() - Date.now() + marginMs;
	if (ms > 0) await sleep(ms);
};

const main = async () => {
	const deployer = await createKeyPairSignerFromBytes(
		Uint8Array.from(
			JSON.parse(readFileSync(process.env.ONCHAIN_E2E_DEPLOYER ?? "", "utf8")),
		),
	);
	const house = await createKeyPairSignerFromBytes(
		Uint8Array.from(JSON.parse(process.env.ONCHAIN_HOUSE_SECRET ?? "")),
	);
	const treasury = (await generateKeyPairSigner()).address;

	await fund(deployer.address);
	await fund(house.address);
	await sendInstructions(rpc, deployer, [
		await initializeInstruction({
			programId,
			authority: deployer.address,
			admin: house.address,
			treasury,
		}),
	]);

	const [a, b, c] = [
		await makePlayer("alice"),
		await makePlayer("bob"),
		await makePlayer("carol"),
	] as [IPlayer, IPlayer, IPlayer];

	console.log("Staked Duel");
	const { runId: duelId } = await createDuel(a.user, SOL / 10n);
	const duel = await getRunBoard(duelId);
	check(duel.onchain?.staked, "the Duel is staked on chain");
	const chainDuel = await fetchRun(rpc, programId, duelId);
	check(chainDuel?.entryFee === SOL / 10n, "entry fee recorded on chain");

	const verify = await getRunVerify(duelId, a.user.id);
	check(
		toHex(await sha256(verify?.boardPreimage ?? "")) === verify?.boardHash &&
			toHex(new Uint8Array(chainDuel?.boardHash ?? [])) === verify?.boardHash,
		"board hash on chain matches the board preimage",
	);

	const picks = await squadFor(duelId);
	await expectRunError(
		() => joinRun(a.user, duelId, picks),
		"a staked Run refuses a join without the wallet transaction",
	);

	// Seal one squad on chain but claim another to the server.
	const salt = randomSalt();
	const signature = await sendInstructions(rpc, a.signer, [
		await joinRunInstruction({
			programId,
			runId: duelId,
			player: a.signer.address,
			commitment: await squadCommitment({
				runId: duelId,
				player: a.signer.address,
				picks,
				salt,
			}),
		}),
	]);
	await expectRunError(
		() => joinRun(a.user, duelId, [...picks].reverse(), { salt, signature }),
		"a squad that does not match the seal is refused",
	);
	await joinRun(a.user, duelId, picks, { salt, signature });
	const stateA = await getRunState(duelId, { userId: a.user.id });
	check(stateA.myOnchain?.sealed, "the sealed squad is accepted");

	await sealAndJoin(a, duelId, await squadFor(duelId, 1), true);
	check(
		(await getRunState(duelId, { userId: a.user.id })).myOnchain?.sealed,
		"a squad change is re-sealed with update_squad",
	);

	const hidden = await getRunVerify(duelId, b.user.id);
	check(
		hidden?.entries[0]?.salt === null,
		"another player cannot see the salt before the bell",
	);

	console.log("Settled Run: three players, prizes delivered automatically");
	const settledRun = await quickRun(SOL / 10n, duelId);
	for (const [index, player] of [a, b, c].entries()) {
		await sealAndJoin(
			player,
			settledRun.id,
			await squadFor(settledRun.id, index),
		);
	}
	const treasuryBefore = await balance(treasury);
	const before = await Promise.all(
		[a, b, c].map(({ signer }) => balance(signer.address)),
	);

	// Scoring waits one tick past the end before it is final.
	await waitUntil(new Date(settledRun.endsAt.getTime() + 75_000));
	const final = await getRunState(settledRun.id, { userId: a.user.id });
	check(final.live?.settled, "the Run is settled in the game");

	const chainSettled = await fetchRun(rpc, programId, settledRun.id);
	check(chainSettled?.status === "SETTLED", "and on chain");
	check(
		(await balance(treasury)) - treasuryBefore === 60_000_000n,
		"the treasury received 20% of 0.3 SOL",
	);

	const after = await Promise.all(
		[a, b, c].map(({ signer }) => balance(signer.address)),
	);
	const won = after.map((value, index) => value - (before[index] ?? 0n));
	check(
		[...won].sort().join() ===
			[48_000_000n, 72_000_000n, 120_000_000n].sort().join(),
		`winners were paid 50/30/20 of the 80% without signing (${won.join(", ")})`,
	);

	const proof = await getRunVerify(settledRun.id, null);
	check(
		toHex(await sha256(proof?.resultPreimage ?? "")) === proof?.resultHash &&
			toHex(new Uint8Array(chainSettled?.resultHash ?? [])) ===
				proof?.resultHash,
		"result hash on chain matches the result preimage",
	);
	for (const entry of proof?.entries ?? []) {
		check(
			entry.squadPreimage !== null &&
				toHex(await sha256(entry.squadPreimage)) === entry.commitment,
			`${entry.name}'s squad and salt are revealed and match the seal`,
		);
	}

	console.log("Cancelled Run: one player, refunded automatically");
	const lonely = await quickRun(SOL / 10n, duelId);
	await sealAndJoin(a, lonely.id, await squadFor(lonely.id));
	const beforeRefund = await balance(a.signer.address);
	await waitUntil(lonely.startsAt);
	await getRunState(lonely.id, { userId: a.user.id });
	check(
		(await fetchRun(rpc, programId, lonely.id))?.status === "CANCELLED",
		"a staked Run with one player is cancelled at the bell",
	);
	check(
		(await balance(a.signer.address)) - beforeRefund > SOL / 10n,
		"the fee (and the entry's rent) came back without a click",
	);

	console.log("Free Run: optional seal");
	const free = await quickRun(0n, duelId);
	const freePicks = await squadFor(free.id);
	await joinRun(b.user, free.id, freePicks);
	check(
		(await getRunState(free.id, { userId: b.user.id })).myOnchain?.sealed ===
			false,
		"a free Run joins without any transaction",
	);
	await sealAndJoin(b, free.id, freePicks);
	check(
		(await getRunState(free.id, { userId: b.user.id })).myOnchain?.sealed,
		"and can be sealed afterwards",
	);
	await joinRun(b.user, free.id, await squadFor(free.id, 2));
	check(
		(await getRunState(free.id, { userId: b.user.id })).myOnchain?.sealed ===
			false,
		"changing the squad without a new seal marks it unsealed",
	);

	console.log("All server checks passed.");
	await db.$disconnect();
};

main().catch(async (error) => {
	console.error(error);
	await db.$disconnect();
	process.exit(1);
});
