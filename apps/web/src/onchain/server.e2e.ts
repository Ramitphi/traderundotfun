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
	ensureScheduledRuns,
	getRunBoard,
	getRunPool,
	getRunState,
	getRunVerify,
	joinRun,
	listRuns,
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

const rpc = createSolanaRpc(process.env.SOLANA_TEST_RPC_URL ?? "");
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
const quickRun = async (
	feeLamports: bigint,
	source: string,
	format: "DUEL" | "LOBBY" | "DAILY" = "DUEL",
	leadMs = 25_000,
) => {
	const template = await db.run.findUniqueOrThrow({
		where: { id: source },
		include: { tokens: true },
	});
	const startsAt = new Date(Math.ceil((Date.now() + leadMs) / 1000) * 1000);
	const run = await db.run.create({
		data: {
			format,
			name: `Quick test ${format}`,
			draftOpensAt: new Date(),
			startsAt,
			endsAt: new Date(startsAt.getTime() + 60_000),
			tickSeconds: 60,
			maxPlayers: format === "DUEL" ? 2 : 50,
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

/** Lobbies and the Daily take entry fees too: every payout case, side by side. */
const paidLobbies = async (template: string, treasury: string) => {
	console.log("Scheduled Lobby and Daily are priced from $5");
	if (!process.env.DATABASE_URL?.includes("localhost")) {
		throw new Error("Refusing to run against a non-local database");
	}
	// Leftovers from an earlier run of this database would already hold the slots.
	await db.run.deleteMany({
		where: { slotKey: { not: null }, endsAt: { gt: new Date() } },
	});
	await ensureScheduledRuns();
	const scheduled = await db.run.findMany({
		where: { slotKey: { not: null }, endsAt: { gt: new Date() } },
		include: { tokens: true },
	});
	const freeLobbies = scheduled.filter(({ slotKey }) =>
		slotKey?.startsWith("LOBBY:"),
	);
	const paidLobbies = scheduled.filter(({ slotKey }) =>
		slotKey?.startsWith("LOBBY-PAID:"),
	);
	const daily = scheduled.find(({ format }) => format === "DAILY");
	check(
		freeLobbies.length > 0 &&
			paidLobbies.length === freeLobbies.length &&
			daily,
		"each Lobby slot has a free and a paid Lobby, plus the Daily",
	);
	for (const free of freeLobbies) {
		check(
			free.entryFeeLamports === 0n,
			`${free.name}: free, so house bots fill it at the bell`,
		);
		const paid = paidLobbies.find(
			({ startsAt }) => startsAt.getTime() === free.startsAt.getTime(),
		);
		const addresses = (run: typeof free) =>
			run.tokens
				.map(({ tokenAddress, heat }) => `${tokenAddress}:${heat}`)
				.sort()
				.join();
		check(
			paid && paid.theme === free.theme && addresses(paid) === addresses(free),
			`${paid?.name}: same theme and board as its free twin`,
		);
	}
	for (const run of [...paidLobbies, daily]) {
		if (!run) continue;
		const chain = await fetchRun(rpc, programId, run.id);
		check(
			run.entryFeeLamports === 25_000_000n &&
				run.entryFeeUsd === 5 &&
				chain?.entryFee === 25_000_000n,
			`${run.name}: entry fee 0.025 devnet SOL ($5 at the simulated $200 SOL), on chain`,
		);
	}
	const lobbyRow = (await getRunPool(paidLobbies[0]?.id ?? "")) ?? null;
	check(
		lobbyRow?.source === "chain" && lobbyRow.poolLamports === "0",
		"the prize pool is read from Solana (empty before anyone pays)",
	);
	// Only the scheduled pair: paid test Lobbies from earlier sections may be listed too.
	const pairIds = new Set([...freeLobbies, ...paidLobbies].map(({ id }) => id));
	const order = (await listRuns(null)).filter(({ id }) => pairIds.has(id));
	check(order[0]?.entryFeeLamports === "0", "the free Lobby is listed first");

	const FEE = 25_000_000n;
	const cases = [
		{ label: "Lobby, 4 paid", format: "LOBBY" as const, players: 4 },
		{ label: "Lobby, 2 paid", format: "LOBBY" as const, players: 2 },
		{ label: "Lobby, 1 paid", format: "LOBBY" as const, players: 1 },
		{ label: "Lobby, nobody paid", format: "LOBBY" as const, players: 0 },
		{ label: "Daily, 3 paid", format: "DAILY" as const, players: 3 },
	];

	const runs = [];
	for (const item of cases) {
		runs.push({
			...item,
			run: await quickRun(FEE, template, item.format, 60_000),
			members: [] as IPlayer[],
			before: [] as bigint[],
		});
	}

	for (const entry of runs) {
		for (let index = 0; index < entry.players; index++) {
			const player = await makePlayer(`p${index}`);
			await sealAndJoin(
				player,
				entry.run.id,
				await squadFor(entry.run.id, index),
			);
			entry.members.push(player);
		}
	}

	const pool4 = await getRunPool(runs[0]?.run.id ?? "");
	check(
		pool4?.poolLamports === (4n * FEE).toString() &&
			pool4.prizePoolLamports === ((4n * FEE * 80n) / 100n).toString(),
		"the prize pool box shows 80% of what 4 players paid",
	);

	for (const entry of runs) {
		entry.before = await Promise.all(
			entry.members.map(({ signer }) => balance(signer.address)),
		);
	}
	const treasuryBefore = await balance(treasury);

	const last = runs.at(-1)?.run;
	if (!last) throw new Error("no runs");
	console.log("  (waiting for the bell and the end of five Runs)");
	await waitUntil(new Date(last.endsAt.getTime() + 75_000));

	let houseShare = 0n;

	for (const entry of runs) {
		const state = await getRunState(entry.run.id, { userId: null });
		const chain = await fetchRun(rpc, programId, entry.run.id);
		const rows = await db.runEntry.findMany({ where: { runId: entry.run.id } });

		check(
			rows.every(({ isBot }) => !isBot),
			`${entry.label}: no house bots in a paid Run`,
		);

		const after = await Promise.all(
			entry.members.map(({ signer }) => balance(signer.address)),
		);
		const gained = after.map(
			(value, index) => value - (entry.before[index] ?? 0n),
		);

		if (entry.players < 2) {
			check(
				chain?.status === "CANCELLED",
				`${entry.label}: cancelled on chain at the bell`,
			);
			check(
				gained.every((value) => value > FEE),
				`${entry.label}: every fee (and the entry's rent) came back automatically`,
			);
			check(state.live !== null, `${entry.label}: the Run page still loads`);
			continue;
		}

		check(
			state.live?.settled && chain?.status === "SETTLED",
			`${entry.label}: settled in the game and on chain`,
		);

		const pool = FEE * BigInt(entry.players);
		const prizes = pool - (pool * 2000n) / 10_000n;
		const expected =
			entry.players === 2
				? [prizes]
				: [(prizes * 50n) / 100n, (prizes * 30n) / 100n, (prizes * 20n) / 100n];
		const paid = gained
			.filter((value) => value > 0n)
			.sort((a, b) => (a > b ? -1 : 1));

		check(
			paid.join() === expected.join(),
			`${entry.label}: winners paid ${expected.map((v) => solText(v)).join(" / ")} SOL without signing`,
		);
		houseShare += pool - expected.reduce((sum, value) => sum + value, 0n);
	}

	check(
		(await balance(treasury)) - treasuryBefore === houseShare,
		`the treasury received the house's 20% of every settled pool (${solText(houseShare)} SOL)`,
	);
};

const solText = (lamports: bigint) => (Number(lamports) / 1e9).toString();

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
	const settledRun = await quickRun(SOL / 10n, duelId, "LOBBY");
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

	await paidLobbies(duelId, treasury);

	console.log("All server checks passed.");
	await db.$disconnect();
};

main().catch(async (error) => {
	console.error(error);
	await db.$disconnect();
	process.exit(1);
});
