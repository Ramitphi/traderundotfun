/**
 * Live product flow on DEVNET through the real Run service: a paid Lobby with
 * three players who pay and seal through their wallets' transactions, the
 * bell, scoring, settlement, automatic 50/30/20 payouts and the treasury's 20%;
 * then a paid Lobby with one player that is cancelled and refunded.
 *
 * Players are fresh keys funded by the payer (the devnet faucet is closed) and
 * send what is left back at the end. Needs a throwaway local database.
 *
 *   ONCHAIN_PROGRAM_ID=… ONCHAIN_HOUSE_SECRET="$(cat house.json)" DATABASE_URL=… \
 *   LIVE_PAYER=payer.json bun --conditions=react-server src/onchain/devnet-live.e2e.ts
 */
import { readFileSync } from "node:fs";
import {
	address,
	createKeyPairSignerFromBytes,
	generateKeyPairSigner,
	getBase64EncodedWireTransaction,
	getSignatureFromTransaction,
	getTransactionDecoder,
	lamports,
	signTransaction,
} from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";
import {
	ensureScheduledRuns,
	getRunBoard,
	getRunPool,
	getRunState,
	getRunVerify,
	joinRun,
} from "~/server/api/services/run.service";
import { db } from "~/server/db";
import { getHouse, readConfig } from "~/server/onchain/house";
import { anchorRun } from "~/server/onchain/runs";
import { sha256, toHex } from "./hashes";
import { buildSealTransaction } from "./seal";
import { confirmSignature, fetchRun, sendInstructions } from "./send";

const check = (condition: unknown, message: string) => {
	if (!condition) throw new Error(`FAILED: ${message}`);
	console.log(`  ok - ${message}`);
};
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const sol = (value: bigint) => (Number(value) / 1e9).toFixed(4);

const house = await getHouse();
if (!house)
	throw new Error("ONCHAIN_PROGRAM_ID and ONCHAIN_HOUSE_SECRET are needed");
if (!process.env.DATABASE_URL?.includes("localhost")) {
	throw new Error("Use a throwaway local database");
}
const { rpc, programId } = house;
const config = await readConfig(house);
const payer = await createKeyPairSignerFromBytes(
	Uint8Array.from(
		JSON.parse(readFileSync(process.env.LIVE_PAYER ?? "", "utf8")),
	),
);
const balance = async (who: string) =>
	(await rpc.getBalance(address(who), { commitment: "confirmed" }).send())
		.value;

console.log(`Devnet program ${programId}, treasury ${config.treasury}`);

const FEE = 10_000_000n; // 0.01 devnet SOL

/** A paid Lobby whose bell rings in about 90 seconds, on today's real board. */
const paidLobby = async (label: string) => {
	await ensureScheduledRuns();
	const template = await db.run.findFirstOrThrow({
		where: { format: "LOBBY", slotKey: { startsWith: "LOBBY:" } },
		orderBy: { createdAt: "desc" },
		include: { tokens: true },
	});
	const startsAt = new Date(Math.ceil((Date.now() + 90_000) / 60_000) * 60_000);
	const run = await db.run.create({
		data: {
			format: "LOBBY",
			theme: template.theme,
			name: `Live test: ${label}`,
			draftOpensAt: new Date(),
			startsAt,
			endsAt: new Date(startsAt.getTime() + 60_000),
			tickSeconds: 60,
			maxPlayers: 50,
			dataSource: template.dataSource,
			entryFeeLamports: FEE,
			entryFeeUsd: null,
			tokens: {
				create: template.tokens.map(({ id, runId, ...token }) => token),
			},
		},
	});
	check(
		await anchorRun(run.id),
		`${label}: Run opened on devnet with its board hash`,
	);
	return run;
};

const makePlayer = async (name: string) => {
	const signer = await generateKeyPairSigner();
	await sendInstructions(rpc, payer, [
		getTransferSolInstruction({
			source: payer,
			destination: signer.address,
			amount: lamports(25_000_000n),
		}),
	]);
	const user = await db.user.create({
		data: {
			privyId: `live-${name}-${signer.address}`,
			walletAddress: signer.address,
			userName: `${name}-${signer.address.slice(0, 4)}`,
		},
	});
	return { signer, user };
};

/** Exactly what the browser does at lock-in: the same transaction bytes, signed by the wallet. */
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
	const { value: blockhash } = await rpc.getLatestBlockhash().send();
	const { salt, transaction } = await buildSealTransaction({
		programId,
		runId,
		player: player.signer.address,
		picks,
		joined: false,
		blockhash,
	});
	const signed = await signTransaction(
		[player.signer.keyPair],
		getTransactionDecoder().decode(transaction),
	);
	await rpc
		.sendTransaction(getBase64EncodedWireTransaction(signed), {
			encoding: "base64",
		})
		.send();
	const signature = getSignatureFromTransaction(signed);
	await confirmSignature(rpc, signature);
	await joinRun(player.user, runId, picks, { salt, signature });
	console.log(`  ${player.user.userName} paid and sealed: ${signature}`);
};

console.log("Paid Lobby with three players");
const lobby = await paidLobby("3 players");
const players = [
	await makePlayer("alice"),
	await makePlayer("bob"),
	await makePlayer("carol"),
];
for (const [index, player] of players.entries()) {
	await payAndLockIn(player, lobby.id, index);
}
const pool = await getRunPool(lobby.id);
check(
	pool?.source === "chain" && pool.poolLamports === (3n * FEE).toString(),
	`prize pool read from devnet: ${sol(BigInt(pool?.prizePoolLamports ?? 0))} SOL (80% of 0.03)`,
);

const before = await Promise.all(
	players.map(({ signer }) => balance(signer.address)),
);
const treasuryBefore = await balance(config.treasury);

console.log(
	`  waiting for the bell (${lobby.startsAt.toISOString()}) and the end, plus a tick`,
);
await sleep(lobby.endsAt.getTime() + 75_000 - Date.now());

const state = await getRunState(lobby.id, {
	userId: players[0]?.user.id ?? null,
});
check(state.live?.settled, "scored and settled in the game");
const chain = await fetchRun(rpc, programId, lobby.id);
check(
	chain?.status === "SETTLED",
	`settled on devnet (result hash ${toHex(new Uint8Array(chain?.resultHash ?? [])).slice(0, 16)}…)`,
);
check(
	(await balance(config.treasury)) - treasuryBefore === 6_000_000n,
	"treasury received 20% (0.006 SOL)",
);
const after = await Promise.all(
	players.map(({ signer }) => balance(signer.address)),
);
const won = after.map((value, index) => value - (before[index] ?? 0n));
check(
	[...won].sort().join() ===
		[4_800_000n, 7_200_000n, 12_000_000n].sort().join(),
	`winners paid 50/30/20 of 0.024 SOL automatically: ${won.map(sol).join(", ")}`,
);
const ranks = state.live?.entries.map(
	(entry) => `${entry.rank}. ${entry.name} ${entry.total.toFixed(1)}`,
);
console.log(`  leaderboard: ${ranks?.join(" | ")}`);

const proof = await getRunVerify(lobby.id, null);
check(
	toHex(await sha256(proof?.boardPreimage ?? "")) === proof?.boardHash &&
		toHex(await sha256(proof?.resultPreimage ?? "")) === proof?.resultHash,
	"board and result hashes match what is on devnet",
);
for (const entry of proof?.entries ?? []) {
	check(
		entry.squadPreimage &&
			toHex(await sha256(entry.squadPreimage)) === entry.commitment,
		`${entry.name}: squad revealed after the bell matches its seal; payout ${entry.payoutSig?.slice(0, 12)}…`,
	);
}

console.log("Paid Lobby with one player: cancelled and refunded");
const lonely = await paidLobby("1 player");
const solo = players[0];
if (!solo) throw new Error("no player");
await payAndLockIn(solo, lonely.id, 0);
const soloBefore = await balance(solo.signer.address);
await sleep(lonely.startsAt.getTime() + 20_000 - Date.now());
await getRunState(lonely.id, { userId: solo.user.id });
check(
	(await fetchRun(rpc, programId, lonely.id))?.status === "CANCELLED",
	"cancelled on devnet at the bell (fewer than 2 paid)",
);
check(
	(await balance(solo.signer.address)) - soloBefore > FEE,
	"fee (and the entry's rent) refunded automatically",
);

// Send what the test players hold back to the payer.
for (const { signer } of players) {
	const left = await balance(signer.address);
	if (left > 5_000n) {
		await sendInstructions(rpc, signer, [
			getTransferSolInstruction({
				source: signer,
				destination: payer.address,
				amount: lamports(left - 5_000n),
			}),
		]);
	}
}
console.log("Live devnet product flow passed.");
await db.$disconnect();
