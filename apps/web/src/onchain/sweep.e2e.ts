/**
 * Payouts without anyone watching: only the background sweep (run from the
 * Runs list) is called, never the Run page. Covers a paid Lobby with one payer
 * (cancelled and refunded), a payer whose squad never reached the game
 * (refunded from the chain), a payer whose save arrives just after the bell
 * (kept in the Run, which settles), and a Sprint (settled and paid).
 * Run by onchain/scripts/server-e2e.sh after server.e2e.ts.
 */
import {
	address,
	createSolanaRpc,
	generateKeyPairSigner,
	lamports,
} from "@solana/kit";
import {
	getRunBoard,
	joinRun,
	SPRINT_ENTRY_FEE_LAMPORTS,
	sweepOnchainRuns,
} from "~/server/api/services/run.service";
import { db } from "~/server/db";
import { anchorRun, readOnchainRun } from "~/server/onchain/runs";
import { randomSalt, squadCommitment } from "./hashes";
import { joinRunInstruction } from "./program";
import { confirmSignature, sendInstructions } from "./send";

const rpc = createSolanaRpc(process.env.SOLANA_TEST_RPC_URL ?? "");
const programId = address(process.env.ONCHAIN_PROGRAM_ID ?? "");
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

const makePlayer = async (name: string) => {
	const signer = await generateKeyPairSigner();
	await confirmSignature(
		rpc,
		await rpc.requestAirdrop(signer.address, lamports(2n * SOL)).send(),
	);
	const user = await db.user.create({
		data: {
			privyId: `sweep-${name}-${signer.address}`,
			walletAddress: signer.address,
			userName: `${name}-${signer.address.slice(0, 4)}`,
		},
	});
	return { signer, user };
};

/** Pays and seals on chain; `save` also tells the game (as the browser does). */
const pay = async (
	player: Awaited<ReturnType<typeof makePlayer>>,
	runId: string,
	save: boolean,
) => {
	const board = await getRunBoard(runId);
	const picks = [...board.tokens]
		.sort((a, b) => a.heat - b.heat)
		.slice(0, 5)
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
			programId,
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
	const seal = { salt, signature };
	if (save) await joinRun(player.user, runId, picks, seal);
	return { picks, seal };
};

const quickRun = async (format: "LOBBY" | "SPRINT", template: string) => {
	const source = await db.run.findUniqueOrThrow({
		where: { id: template },
		include: { tokens: true },
	});
	const startsAt = new Date(Math.ceil((Date.now() + 45_000) / 1000) * 1000);
	const run = await db.run.create({
		data: {
			format,
			theme: source.theme,
			name: `Sweep test ${format}`,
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
	await anchorRun(run.id);
	return run;
};

/** Calls only the sweep until the Run's on-chain status matches, or gives up. */
const sweepUntil = async (runId: string, status: string, deadline: number) => {
	while (Date.now() < deadline) {
		await sweepOnchainRuns();
		const chain = await readOnchainRun(runId);
		if (chain?.status === status) return chain;
		await sleep(3000);
	}
	return readOnchainRun(runId);
};

const main = async () => {
	const template = await db.run.findFirstOrThrow({
		where: { format: "LOBBY", tokens: { some: {} } },
		orderBy: { createdAt: "desc" },
	});

	// Earlier suites leave Runs the sweep would also pick up; settle them first
	// so this test measures its own Runs.
	for (let i = 0; i < 10 && (await sweepOnchainRuns()) > 0; i++) {}

	console.log("Payouts with nobody on the Run page");
	const a = await makePlayer("lonely");
	const b = await makePlayer("known");
	const c = await makePlayer("unsaved");
	const d = await makePlayer("sprinter");
	const e = await makePlayer("ontime");
	const f = await makePlayer("late");

	const lonely = await quickRun("LOBBY", template.id);
	const ghost = await quickRun("LOBBY", template.id);
	const sprint = await quickRun("SPRINT", template.id);
	const late = await quickRun("LOBBY", template.id);

	await pay(a, lonely.id, true);
	await pay(b, ghost.id, true);
	await pay(c, ghost.id, false);
	await pay(d, sprint.id, true);
	await pay(e, late.id, true);
	const lateSave = await pay(f, late.id, false);

	const before = await Promise.all(
		[a, b, c, d, e, f].map(({ signer }) => balance(signer.address)),
	);
	const [beforeA, beforeB, beforeC, beforeD, beforeE, beforeF] = before.map(
		BigInt,
	) as [bigint, bigint, bigint, bigint, bigint, bigint];

	await sleep(late.startsAt.getTime() + 2000 - Date.now());

	// The bell has rung and the sweep runs before the late player's save lands.
	await sweepOnchainRuns();
	check(
		(await readOnchainRun(late.id))?.status === "OPEN",
		"a paid Lobby is not cancelled while a payer who sealed before the bell is still saving",
	);
	let refused = false;
	try {
		await joinRun(f.user, late.id, lateSave.picks);
	} catch {
		refused = true;
	}
	check(refused, "after the bell, a squad with no seal is refused");
	await joinRun(f.user, late.id, lateSave.picks, lateSave.seal);
	check(
		(
			await db.runEntry.findFirst({
				where: { runId: late.id, userId: f.user.id },
			})
		)?.onchainEntry === true,
		"a squad sealed before the bell can still be saved just after it",
	);

	const lonelyChain = await sweepUntil(
		lonely.id,
		"CANCELLED",
		Date.now() + 60_000,
	);
	check(
		lonelyChain?.status === "CANCELLED",
		"paid Lobby with one payer: the sweep cancelled it at the bell",
	);
	check(
		(await balance(a.signer.address)) - beforeA > FEE,
		"and refunded the payer, with nobody on the Run page",
	);

	const ghostChain = await sweepUntil(
		ghost.id,
		"CANCELLED",
		ghost.endsAt.getTime() + 150_000,
	);
	check(
		ghostChain?.status === "CANCELLED",
		"a Run with a payer the game never saw is cancelled, not settled against them",
	);
	check(
		(await balance(c.signer.address)) - beforeC > FEE,
		"the payer whose squad never saved is refunded from the chain",
	);
	check(
		(await balance(b.signer.address)) - beforeB > FEE,
		"and so is the other payer",
	);

	const sprintChain = await sweepUntil(
		sprint.id,
		"SETTLED",
		sprint.endsAt.getTime() + 150_000,
	);
	check(
		sprintChain?.status === "SETTLED",
		"a finished Sprint is settled by the sweep",
	);
	await sweepOnchainRuns();
	check(
		(await balance(d.signer.address)) - beforeD === (FEE * 80n) / 100n,
		"and its lone payer is paid the 80% without opening the page",
	);

	const lateChain = await sweepUntil(
		late.id,
		"SETTLED",
		late.endsAt.getTime() + 150_000,
	);
	check(
		lateChain?.status === "SETTLED",
		"the Lobby with the late save is settled, not cancelled",
	);
	await sweepOnchainRuns();
	const gains =
		(await balance(e.signer.address)) -
		beforeE +
		((await balance(f.signer.address)) - beforeF);
	check(
		gains === (2n * FEE * 80n) / 100n,
		"and its winner is paid 80% of both fees",
	);

	console.log("All sweep checks passed.");
	await db.$disconnect();
};

main().catch(async (error) => {
	console.error(error);
	await db.$disconnect();
	process.exit(1);
});
