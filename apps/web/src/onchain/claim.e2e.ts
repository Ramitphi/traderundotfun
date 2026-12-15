/**
 * The claim button: a player has the house send their prize or refund now,
 * without waiting for the background sweep. Covers a claim before any sweep, a
 * second claim (never pays twice), a claim racing the sweep, a claim after the
 * sweep already paid, a loser's claim, a refund claim, and the refusals.
 * Run by onchain/scripts/server-e2e.sh after sweep.e2e.ts.
 */
import {
	address,
	createSolanaRpc,
	generateKeyPairSigner,
	lamports,
} from "@solana/kit";
import {
	claimPayout,
	joinRun,
	RunError,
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
const FEE = 10_000_000n;
const PRIZE = (2n * FEE * 80n) / 100n;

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
			privyId: `claim-${name}-${signer.address}`,
			walletAddress: signer.address,
			userName: `${name}-${signer.address.slice(0, 4)}`,
		},
	});
	return { signer, user };
};
type TPlayer = Awaited<ReturnType<typeof makePlayer>>;

/** Pays, seals and saves a squad, as the browser does. */
const pay = async (player: TPlayer, runId: string, offset: number) => {
	const tokens = await db.runToken.findMany({
		where: { runId },
		orderBy: { heat: "asc" },
	});
	const picks = tokens.slice(offset, offset + 5).map((token, index) => ({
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
	await joinRun(player.user, runId, picks, { salt, signature });
};

const quickRun = async (template: string, fee: bigint) => {
	const source = await db.run.findUniqueOrThrow({
		where: { id: template },
		include: { tokens: true },
	});
	const startsAt = new Date(Math.ceil((Date.now() + 45_000) / 1000) * 1000);
	const run = await db.run.create({
		data: {
			format: "LOBBY",
			theme: source.theme,
			name: "Claim test",
			draftOpensAt: new Date(),
			startsAt,
			endsAt: new Date(startsAt.getTime() + 60_000),
			tickSeconds: 60,
			maxPlayers: 50,
			dataSource: source.dataSource,
			entryFeeLamports: fee,
			tokens: {
				create: source.tokens.map(({ id, runId, ...token }) => token),
			},
		},
	});
	if (fee > 0n) await anchorRun(run.id);
	return run;
};

const refused = async (action: () => Promise<unknown>) => {
	try {
		await action();
		return false;
	} catch (error) {
		return error instanceof RunError;
	}
};

/** Claims for both players; returns the winner, the loser and the winner's result. */
const claimBoth = async (a: TPlayer, b: TPlayer, runId: string) => {
	const [ra, rb] = [
		await claimPayout(a.user, runId),
		await claimPayout(b.user, runId),
	];
	return ra.state === "PAID"
		? { winner: a, loser: b, won: ra, lost: rb }
		: { winner: b, loser: a, won: rb, lost: ra };
};

const main = async () => {
	const template = await db.run.findFirstOrThrow({
		where: { format: "LOBBY", tokens: { some: {} } },
		orderBy: { createdAt: "desc" },
	});

	// Settle what earlier suites left, so the sweep below works on these Runs.
	for (let i = 0; i < 10 && (await sweepOnchainRuns()) > 0; i++) {}

	console.log("Claiming prizes and refunds");
	const players = await Promise.all(
		["a1", "a2", "b1", "b2", "c1", "c2", "solo", "outsider"].map(makePlayer),
	);
	const [a1, a2, b1, b2, c1, c2, solo, outsider] = players as [
		TPlayer,
		TPlayer,
		TPlayer,
		TPlayer,
		TPlayer,
		TPlayer,
		TPlayer,
		TPlayer,
	];

	const first = await quickRun(template.id, FEE);
	const race = await quickRun(template.id, FEE);
	const later = await quickRun(template.id, FEE);
	const lonely = await quickRun(template.id, FEE);
	const free = await quickRun(template.id, 0n);

	await pay(a1, first.id, 0);
	await pay(a2, first.id, 2);
	await pay(b1, race.id, 0);
	await pay(b2, race.id, 2);
	await pay(c1, later.id, 0);
	await pay(c2, later.id, 2);
	await pay(solo, lonely.id, 0);

	check(
		await refused(() => claimPayout(a1.user, first.id)),
		"no claim before the Run is over",
	);
	check(
		await refused(() => claimPayout(outsider.user, first.id)),
		"no claim for a player who did not pay",
	);
	check(
		await refused(() => claimPayout(a1.user, free.id)),
		"no claim in a free Run",
	);

	// Refund: the one-payer Lobby is cancelled at the bell; claiming sends it.
	await sleep(lonely.startsAt.getTime() + 2000 - Date.now());
	const soloBefore = await balance(solo.signer.address);
	const refund = await claimPayout(solo.user, lonely.id);
	check(
		refund.state === "REFUNDED" && refund.signature,
		"a payer in a cancelled Lobby claims the refund",
	);
	check(
		(await balance(solo.signer.address)) - soloBefore > FEE,
		"and gets the fee back (with the entry's rent), signing nothing",
	);
	check(
		(await claimPayout(solo.user, lonely.id)).signature === refund.signature,
		"claiming the refund again changes nothing",
	);

	const before = new Map<string, bigint>();
	for (const p of [a1, a2, b1, b2, c1, c2]) {
		before.set(p.user.id, await balance(p.signer.address));
	}
	const gain = async (p: TPlayer) =>
		(await balance(p.signer.address)) - (before.get(p.user.id) ?? 0n);

	// After the last minute is scored: claim before any sweep has run.
	await sleep(first.endsAt.getTime() + 80_000 - Date.now());
	const firstClaims = await claimBoth(a1, a2, first.id);
	check(
		firstClaims.won.state === "PAID" && firstClaims.won.signature,
		"the winner claims before the sweep: settled and paid at once",
	);
	check(
		(await readOnchainRun(first.id))?.status === "SETTLED",
		"the claim settled the Run on chain",
	);
	check(
		firstClaims.lost.state === "NO_PRIZE",
		"the other player's claim says no prize",
	);
	check(
		(await gain(firstClaims.winner)) === PRIZE &&
			(await gain(firstClaims.loser)) === 0n,
		`the winner received exactly ${Number(PRIZE) / 1e9} SOL`,
	);
	const again = await claimPayout(firstClaims.winner.user, first.id);
	check(
		again.state === "PAID" &&
			again.signature === firstClaims.won.signature &&
			(await gain(firstClaims.winner)) === PRIZE,
		"a second click shows the same payout and pays nothing more",
	);

	// A claim racing the sweep pays once.
	const [raceB1, raceB2] = await Promise.all([
		claimPayout(b1.user, race.id),
		claimPayout(b2.user, race.id),
		sweepOnchainRuns(),
	]);
	const raceWinner = raceB1.state === "PAID" ? b1 : b2;
	check(
		[raceB1.state, raceB2.state].sort().join() === "NO_PRIZE,PAID",
		"claims racing the sweep: one paid, one no prize",
	);
	check(
		(await gain(raceWinner)) === PRIZE,
		"and the winner is paid exactly once",
	);

	// After the sweep has already paid: the claim just shows it.
	const deadline = later.endsAt.getTime() + 200_000;
	let paidBySweep = false;
	while (!paidBySweep && Date.now() < deadline) {
		await sweepOnchainRuns();
		paidBySweep =
			(await db.runEntry.count({
				where: { runId: later.id, payoutSig: { not: null } },
			})) > 0;
		if (!paidBySweep) await sleep(3000);
	}
	check(paidBySweep, "the sweep paid the third Lobby on its own");
	const laterClaims = await claimBoth(c1, c2, later.id);
	const sweptSig = (
		await db.runEntry.findFirstOrThrow({
			where: { runId: later.id, payoutSig: { not: null } },
		})
	).payoutSig;
	check(
		laterClaims.won.state === "PAID" &&
			laterClaims.won.signature === sweptSig &&
			(await gain(laterClaims.winner)) === PRIZE,
		"claiming after the sweep shows the sweep's payout and pays nothing more",
	);

	console.log("All claim checks passed.");
	await db.$disconnect();
};

main().catch(async (error) => {
	console.error(error);
	await db.$disconnect();
	process.exit(1);
});
