/**
 * Paid Sprints through the real Run service against a local validator:
 * house squads fill the room and rank, but only paying players share the
 * prize pool; a lone payer gets the whole 80% back; nothing is cancelled.
 * Run by onchain/scripts/server-e2e.sh after server.e2e.ts (which initializes
 * the program).
 */
import {
	address,
	createSolanaRpc,
	generateKeyPairSigner,
	lamports,
} from "@solana/kit";
import {
	getRunBoard,
	getRunState,
	joinRun,
	SPRINT_ENTRY_FEE_LAMPORTS,
	startSprint,
} from "~/server/api/services/run.service";
import { db } from "~/server/db";
import { getHouse, readConfig } from "~/server/onchain/house";
import { anchorRun, readOnchainRun } from "~/server/onchain/runs";
import { randomSalt, squadCommitment } from "./hashes";
import { joinRunInstruction } from "./program";
import { confirmSignature, fetchRun, sendInstructions } from "./send";

const rpc = createSolanaRpc(process.env.SOLANA_TEST_RPC_URL ?? "");
const SOL = 1_000_000_000n;
const FEE = SPRINT_ENTRY_FEE_LAMPORTS;

const check = (condition: unknown, message: string) => {
	if (!condition) throw new Error(`FAILED: ${message}`);
	console.log(`  ok - ${message}`);
};
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const balance = async (who: string) =>
	(await rpc.getBalance(address(who), { commitment: "confirmed" }).send())
		.value;
const sol = (value: bigint) => (Number(value) / 1e9).toString();

const fund = async (who: string) =>
	confirmSignature(
		rpc,
		await rpc.requestAirdrop(address(who), lamports(2n * SOL)).send(),
	);

const makePlayer = async (name: string) => {
	const signer = await generateKeyPairSigner();
	await fund(signer.address);
	const user = await db.user.create({
		data: {
			privyId: `sprint-${name}-${signer.address}`,
			walletAddress: signer.address,
			userName: `${name}-${signer.address.slice(0, 4)}`,
		},
	});
	return { signer, user };
};

const payAndLockIn = async (
	player: Awaited<ReturnType<typeof makePlayer>>,
	runId: string,
	offset: number,
) => {
	const board = await getRunBoard(runId);
	const picks = [...board.tokens]
		.sort((a, b) => a.heat - b.heat)
		.slice(offset, offset + 5)
		.map((token, index) => ({
			runTokenId: token.id,
			role: (index === 0 ? "CAPTAIN" : index === 1 ? "SHORT" : "NONE") as
				| "CAPTAIN"
				| "SHORT"
				| "NONE",
		}));
	const salt = randomSalt();
	const signature = await sendInstructions(rpc, player.signer, [
		await joinRunInstruction({
			programId: address(process.env.ONCHAIN_PROGRAM_ID ?? ""),
			runId,
			player: player.signer.address,
			commitment: await squadCommitment({
				runId,
				player: player.signer.address,
				picks,
				salt,
			}),
		}),
	]);
	await joinRun(player.user, runId, picks, { salt, signature });
};

/** A paid Sprint whose bell is a minute away and which lasts one minute. */
const quickSprint = async (template: string) => {
	const source = await db.run.findUniqueOrThrow({
		where: { id: template },
		include: { tokens: true },
	});
	const startsAt = new Date(Math.ceil((Date.now() + 60_000) / 1000) * 1000);
	const run = await db.run.create({
		data: {
			format: "SPRINT",
			theme: source.theme,
			name: "Quick test Sprint",
			draftOpensAt: new Date(),
			startsAt,
			endsAt: new Date(startsAt.getTime() + 60_000),
			tickSeconds: 60,
			maxPlayers: 50,
			dataSource: source.dataSource,
			entryFeeLamports: FEE,
			tokens: {
				create: source.tokens.map(({ id, runId, ...token }) => token),
			},
		},
	});
	check(await anchorRun(run.id), "a paid Sprint is recorded on chain");
	return run;
};

const main = async () => {
	if (!process.env.DATABASE_URL?.includes("localhost")) {
		throw new Error("Use a throwaway local database");
	}
	const house = await getHouse();
	if (!house) throw new Error("on-chain settings missing");
	const config = await readConfig(house);

	console.log("Starting a Sprint from the Runs page");
	const { runId } = await startSprint();
	const sprint = await db.run.findUniqueOrThrow({ where: { id: runId } });
	const chain = await fetchRun(rpc, house.programId, runId);
	check(
		sprint.format === "SPRINT" &&
			sprint.entryFeeLamports === FEE &&
			chain?.entryFee === FEE,
		"the Sprint is paid (0.01 devnet SOL) and its Run account is on chain",
	);
	check(
		(await startSprint()).runId === runId,
		"a second click joins the same Sprint room",
	);

	const cases = [1, 2, 3].map((payers) => ({ payers }));
	const runs = [];
	for (const item of cases) {
		runs.push({ ...item, run: await quickSprint(runId) });
	}

	const members: Awaited<ReturnType<typeof makePlayer>>[][] = [];
	for (const entry of runs) {
		const group = [];
		for (let index = 0; index < entry.payers; index++) {
			const player = await makePlayer(`s${entry.payers}-${index}`);
			await payAndLockIn(player, entry.run.id, index);
			group.push(player);
		}
		members.push(group);
	}

	const before = await Promise.all(
		members.map((group) =>
			Promise.all(group.map(({ signer }) => balance(signer.address))),
		),
	);
	const treasuryBefore = await balance(config.treasury);

	const last = runs.at(-1)?.run;
	if (!last) throw new Error("no runs");
	console.log("  (waiting for three Sprints to finish)");
	await sleep(last.endsAt.getTime() + 75_000 - Date.now());

	let houseShare = 0n;
	for (const [index, entry] of runs.entries()) {
		const label = `Sprint with ${entry.payers} payer${entry.payers > 1 ? "s" : ""}`;
		const state = await getRunState(entry.run.id, { userId: null });
		const rows = await db.runEntry.findMany({ where: { runId: entry.run.id } });
		const bots = rows.filter(({ isBot }) => isBot);

		check(
			bots.length > 0 &&
				bots.every(
					({ onchainEntry, prizeLamports }) => !onchainEntry && !prizeLamports,
				),
			`${label}: ${bots.length} house squads played and ranked, with no on-chain entry and no prize`,
		);
		check(state.live?.settled, `${label}: scored and settled in the game`);

		const onchain = await readOnchainRun(entry.run.id);
		check(
			onchain?.status === "SETTLED",
			`${label}: settled on chain, not cancelled`,
		);

		const pool = FEE * BigInt(entry.payers);
		const prizes = pool - (pool * 2000n) / 10_000n;
		const expected =
			entry.payers === 1
				? [prizes]
				: entry.payers === 2
					? [prizes]
					: [
							(prizes * 50n) / 100n,
							(prizes * 30n) / 100n,
							(prizes * 20n) / 100n,
						];

		const after = await Promise.all(
			(members[index] ?? []).map(({ signer }) => balance(signer.address)),
		);
		const gained = after.map(
			(value, at) => value - (before[index]?.[at] ?? 0n),
		);
		const paid = gained
			.filter((value) => value > 0n)
			.sort((a, b) => (a > b ? -1 : 1));
		check(
			paid.join() === expected.join(),
			`${label}: payers received ${expected.map(sol).join(" / ")} SOL, ranked among payers only`,
		);

		const bestBot = Math.min(...bots.map(({ finalRank }) => finalRank ?? 99));
		const bestPayer = Math.min(
			...rows
				.filter(({ isBot }) => !isBot)
				.map(({ finalRank }) => finalRank ?? 99),
		);
		console.log(
			`    (best house squad finished #${bestBot}, best payer #${bestPayer})`,
		);
		houseShare += pool - expected.reduce((sum, value) => sum + value, 0n);
	}

	check(
		(await balance(config.treasury)) - treasuryBefore === houseShare,
		`the treasury received exactly the 20% of every Sprint pool (${sol(houseShare)} SOL)`,
	);

	console.log("All Sprint checks passed.");
	await db.$disconnect();
};

main().catch(async (error) => {
	console.error(error);
	await db.$disconnect();
	process.exit(1);
});
