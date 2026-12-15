/**
 * Smoke test of the deployed program on devnet with tiny amounts: a paid Run
 * with two players that settles and pays the winner, and a Run that is
 * cancelled and refunded. Players are funded from the given payer (the devnet
 * RPC faucet is closed) and send what is left back at the end.
 *
 *   bun scripts/onchain-devnet-smoke.ts <rpc-url> <program-id> <payer.json> <house.json>
 *
 * The house key must be the program's admin. Prints public addresses,
 * signatures and checks only.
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
import { getTransferSolInstruction } from "@solana-program/system";
import {
	randomSalt,
	sha256,
	splitPrizes,
	squadCommitment,
} from "../src/onchain/hashes";
import {
	cancelRunInstruction,
	claimPrizeInstruction,
	createRunInstruction,
	decodeConfig,
	findConfigAddress,
	joinRunInstruction,
	refundInstruction,
	settleRunInstruction,
} from "../src/onchain/program";
import { fetchEntry, fetchRun, sendInstructions } from "../src/onchain/send";

const [rpcUrl, programIdText, payerPath, housePath] = process.argv.slice(2);
if (!rpcUrl || !programIdText || !payerPath || !housePath) {
	console.error(
		"usage: bun scripts/onchain-devnet-smoke.ts <rpc-url> <program-id> <payer.json> <house.json>",
	);
	process.exit(1);
}

const rpc = createSolanaRpc(rpcUrl);
const programId = address(programIdText);
const load = async (path: string) =>
	createKeyPairSignerFromBytes(
		Uint8Array.from(JSON.parse(readFileSync(path, "utf8"))),
	);

const FEE = 10_000_000n; // 0.01 devnet SOL
const check = (condition: unknown, message: string) => {
	if (!condition) throw new Error(`FAILED: ${message}`);
	console.log(`  ok - ${message}`);
};
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const balance = async (who: string) =>
	(await rpc.getBalance(address(who), { commitment: "confirmed" }).send())
		.value;

const payer = await load(payerPath);
const house = await load(housePath);

const { value: configAccount } = await rpc
	.getAccountInfo(await findConfigAddress(programId), { encoding: "base64" })
	.send();
if (!configAccount) throw new Error("The program is not initialized");
const config = decodeConfig(
	new Uint8Array(Buffer.from(configAccount.data[0], "base64")),
);
check(config.admin === house.address, "the house key is the program's admin");
console.log(
	`  treasury: ${config.treasury}, house share ${config.feeBps / 100}%`,
);

const transfer = (from: KeyPairSigner, to: string, amount: bigint) =>
	getTransferSolInstruction({
		source: from,
		destination: address(to),
		amount: lamports(amount),
	});

const players = [await generateKeyPairSigner(), await generateKeyPairSigner()];
const [a, b] = players as [KeyPairSigner, KeyPairSigner];
await sendInstructions(rpc, payer, [
	transfer(payer, a.address, 30_000_000n),
	transfer(payer, b.address, 30_000_000n),
]);
console.log(`  players funded: ${a.address}, ${b.address}`);

const picks = [
	{ runTokenId: "a", role: "CAPTAIN" },
	{ runTokenId: "b", role: "SHORT" },
];

const createRun = async (runId: string) => {
	const startsAt = new Date(Math.ceil((Date.now() + 30_000) / 1000) * 1000);
	const endsAt = new Date(startsAt.getTime() + 5_000);
	const signature = await sendInstructions(rpc, house, [
		await createRunInstruction({
			programId,
			admin: house.address,
			runId,
			boardHash: await sha256(`smoke board ${runId}`),
			startsAt,
			endsAt,
			entryFeeLamports: FEE,
			maxPlayers: 10,
		}),
	]);
	console.log(`  create_run ${signature}`);
	return { startsAt, endsAt };
};

const join = async (runId: string, player: KeyPairSigner) => {
	const signature = await sendInstructions(rpc, player, [
		await joinRunInstruction({
			programId,
			runId,
			player: player.address,
			commitment: await squadCommitment({
				runId,
				player: player.address,
				picks,
				salt: randomSalt(),
			}),
		}),
	]);
	console.log(`  join_run ${signature}`);
};

console.log("Paid Run, two players: settle and pay the winner");
const settledId = crypto.randomUUID();
const { endsAt } = await createRun(settledId);
await join(settledId, a);
await join(settledId, b);
check(
	(await fetchRun(rpc, programId, settledId))?.pool === 2n * FEE,
	"pool holds both fees",
);

await sleep(endsAt.getTime() - Date.now() + 3000);

const treasuryBefore = await balance(config.treasury);
const prizes = splitPrizes(2n * FEE, config.feeBps, [a.address, b.address]);
const settleSig = await sendInstructions(rpc, house, [
	await settleRunInstruction({
		programId,
		admin: house.address,
		treasury: config.treasury,
		runId: settledId,
		resultHash: await sha256(`smoke result ${settledId}`),
		prizes,
	}),
]);
console.log(`  settle_run ${settleSig}`);
check(
	(await fetchRun(rpc, programId, settledId))?.status === "SETTLED",
	"settled on chain",
);
check(
	(await balance(config.treasury)) - treasuryBefore === 4_000_000n,
	"treasury received 20% (0.004 SOL)",
);

const winnerBefore = await balance(a.address);
const claimSig = await sendInstructions(rpc, house, [
	await claimPrizeInstruction({
		programId,
		runId: settledId,
		player: a.address,
	}),
]);
console.log(`  claim_prize ${claimSig}`);
check(
	(await balance(a.address)) - winnerBefore === 16_000_000n,
	"winner received 80% (0.016 SOL), sent by the house",
);
check(
	(await fetchEntry(rpc, programId, settledId, a.address))?.claimed,
	"prize marked as claimed",
);

console.log("Paid Run, one player: cancel and refund");
const cancelledId = crypto.randomUUID();
await createRun(cancelledId);
await join(cancelledId, b);
const cancelSig = await sendInstructions(rpc, house, [
	await cancelRunInstruction({
		programId,
		runId: cancelledId,
		authority: house.address,
	}),
]);
console.log(`  cancel_run ${cancelSig}`);
const refundBefore = await balance(b.address);
const refundSig = await sendInstructions(rpc, house, [
	await refundInstruction({ programId, runId: cancelledId, player: b.address }),
]);
console.log(`  refund ${refundSig}`);
check(
	(await balance(b.address)) - refundBefore > FEE,
	"fee and entry rent returned to the player",
);

// Send what the throwaway players hold back to the payer.
for (const player of players) {
	const left = await balance(player.address);
	if (left > 5_000n) {
		await sendInstructions(rpc, player, [
			transfer(player, payer.address, left - 5_000n),
		]);
	}
}
console.log("Devnet smoke test passed.");
