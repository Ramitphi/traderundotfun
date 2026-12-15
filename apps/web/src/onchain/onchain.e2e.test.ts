/**
 * End-to-end: the TypeScript client against a real local validator running
 * the compiled program. Run with onchain/scripts/e2e.sh (skipped otherwise).
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
	type Address,
	address,
	createKeyPairSignerFromBytes,
	createSolanaRpc,
	generateKeyPairSigner,
	getBase64EncodedWireTransaction,
	getSignatureFromTransaction,
	getTransactionDecoder,
	lamports,
	signTransaction,
	type TransactionSigner,
} from "@solana/kit";
import {
	randomSalt,
	sha256,
	splitPrizes,
	squadCommitment,
	toHex,
} from "./hashes";
import {
	cancelRunInstruction,
	claimPrizeInstruction,
	createRunInstruction,
	initializeInstruction,
	joinRunInstruction,
	refundInstruction,
	settleRunInstruction,
	updateSquadInstruction,
} from "./program";
import { buildSealTransaction } from "./seal";
import {
	confirmSignature,
	fetchEntry,
	fetchRun,
	sendInstructions,
	type TSolanaRpc,
} from "./send";

const RPC_URL = process.env.ONCHAIN_E2E_RPC;
const SOL = 1_000_000_000n;
const FEE = SOL / 10n;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fund = async (rpc: TSolanaRpc, who: Address, sol = 5n) => {
	const signature = await rpc.requestAirdrop(who, lamports(sol * SOL)).send();
	await confirmSignature(rpc, signature);
};

const balance = async (rpc: TSolanaRpc, who: Address) =>
	(await rpc.getBalance(who, { commitment: "confirmed" }).send()).value;

const waitUntil = async (date: Date) => {
	// The validator's clock follows wall time in whole seconds; add a margin.
	const ms = date.getTime() - Date.now() + 2500;
	if (ms > 0) await sleep(ms);
};

describe.skipIf(!RPC_URL)("trade_run client against a local validator", () => {
	const rpc = createSolanaRpc(RPC_URL ?? "http://127.0.0.1:8899");
	const programId = address(
		process.env.ONCHAIN_E2E_PROGRAM_ID ?? "11111111111111111111111111111111",
	);

	let admin: TransactionSigner;
	let treasury: Address;
	let players: TransactionSigner[];

	const PICKS = [
		{ runTokenId: "a", role: "CAPTAIN" },
		{ runTokenId: "b", role: "SHORT" },
		{ runTokenId: "c", role: "NONE" },
		{ runTokenId: "d", role: "NONE" },
		{ runTokenId: "e", role: "NONE" },
	];

	const createRun = async (runId: string, entryFee: bigint, lead = 4000) => {
		const startsAt = new Date(Math.ceil((Date.now() + lead) / 1000) * 1000);
		const endsAt = new Date(startsAt.getTime() + 3000);

		await sendInstructions(rpc, admin, [
			await createRunInstruction({
				programId,
				admin: admin.address,
				runId,
				boardHash: await sha256(`board ${runId}`),
				startsAt,
				endsAt,
				entryFeeLamports: entryFee,
				maxPlayers: 10,
			}),
		]);

		return { startsAt, endsAt };
	};

	const join = async (
		runId: string,
		player: TransactionSigner,
		salt: string,
	) => {
		const commitment = await squadCommitment({
			runId,
			player: player.address,
			picks: PICKS,
			salt,
		});
		await sendInstructions(rpc, player, [
			await joinRunInstruction({
				programId,
				runId,
				player: player.address,
				commitment,
			}),
		]);
		return commitment;
	};

	test("initialize with the deploy key", async () => {
		const deployer = await createKeyPairSignerFromBytes(
			Uint8Array.from(
				JSON.parse(
					readFileSync(process.env.ONCHAIN_E2E_DEPLOYER ?? "", "utf8"),
				),
			),
		);
		admin = await generateKeyPairSigner();
		treasury = (await generateKeyPairSigner()).address;
		players = await Promise.all([1, 2, 3].map(() => generateKeyPairSigner()));

		await Promise.all(
			[deployer, admin, ...players].map((who) => fund(rpc, who.address)),
		);

		await sendInstructions(rpc, deployer, [
			await initializeInstruction({
				programId,
				authority: deployer.address,
				admin: admin.address,
				treasury,
			}),
		]);
	});

	test("create, join, update, settle, claim", async () => {
		const runId = crypto.randomUUID();
		const { startsAt, endsAt } = await createRun(runId, FEE);

		const run = await fetchRun(rpc, programId, runId);
		expect(run?.status).toBe("OPEN");
		expect(run?.boardHash).toEqual(await sha256(`board ${runId}`));

		const [a, b, c] = players as [
			TransactionSigner,
			TransactionSigner,
			TransactionSigner,
		];

		const commitments = [];
		for (const player of [a, b, c]) {
			commitments.push(await join(runId, player, randomSalt()));
		}

		const entry = await fetchEntry(rpc, programId, runId, a.address);
		expect(entry?.commitment).toEqual(commitments[0]);

		// A changes their squad before the bell.
		const newSalt = randomSalt();
		const updated = await squadCommitment({
			runId,
			player: a.address,
			picks: [...PICKS].reverse(),
			salt: newSalt,
		});
		await sendInstructions(rpc, a, [
			await updateSquadInstruction({
				programId,
				runId,
				player: a.address,
				commitment: updated,
			}),
		]);
		expect(
			(await fetchEntry(rpc, programId, runId, a.address))?.commitment,
		).toEqual(updated);

		expect((await fetchRun(rpc, programId, runId))?.pool).toBe(3n * FEE);

		// After the bell nobody can join or change.
		await waitUntil(startsAt);
		const late = await generateKeyPairSigner();
		await fund(rpc, late.address);
		await expect(join(runId, late, randomSalt())).rejects.toThrow();

		await waitUntil(endsAt);

		const prizes = splitPrizes(3n * FEE, 2000, [
			b.address,
			a.address,
			c.address,
		]);
		expect(prizes.map(({ lamports }) => lamports)).toEqual([
			120_000_000n,
			72_000_000n,
			48_000_000n,
		]);

		const treasuryBefore = await balance(rpc, treasury);

		await sendInstructions(rpc, admin, [
			await settleRunInstruction({
				programId,
				admin: admin.address,
				treasury,
				runId,
				resultHash: await sha256("result"),
				prizes,
			}),
		]);

		const settled = await fetchRun(rpc, programId, runId);
		expect(settled?.status).toBe("SETTLED");
		expect(settled?.resultHash).toEqual(await sha256("result"));
		expect((await balance(rpc, treasury)) - treasuryBefore).toBe(60_000_000n);

		// The house delivers every prize; winners sign nothing.
		for (const { player, lamports: prize } of prizes) {
			const before = await balance(rpc, player);
			await sendInstructions(rpc, admin, [
				await claimPrizeInstruction({ programId, runId, player }),
			]);
			expect((await balance(rpc, player)) - before).toBe(prize);
		}

		// A second claim fails.
		await expect(
			sendInstructions(rpc, admin, [
				await claimPrizeInstruction({ programId, runId, player: b.address }),
			]),
		).rejects.toThrow();
	});

	test("the browser's lock-in transaction, signed as a wallet would", async () => {
		const runId = crypto.randomUUID();
		await createRun(runId, FEE);
		const player = await generateKeyPairSigner();
		await fund(rpc, player.address);

		for (const joined of [false, true]) {
			const { value: blockhash } = await rpc.getLatestBlockhash().send();
			const { salt, transaction } = await buildSealTransaction({
				programId,
				runId,
				player: player.address,
				picks: PICKS,
				joined,
				blockhash,
			});

			// What Privy does: sign the serialized bytes and send them.
			const signed = await signTransaction(
				[player.keyPair],
				getTransactionDecoder().decode(transaction),
			);
			await rpc
				.sendTransaction(getBase64EncodedWireTransaction(signed), {
					encoding: "base64",
				})
				.send();
			await confirmSignature(rpc, getSignatureFromTransaction(signed));

			const entry = await fetchEntry(rpc, programId, runId, player.address);
			expect(toHex(new Uint8Array(entry?.commitment ?? []))).toBe(
				toHex(
					await squadCommitment({
						runId,
						player: player.address,
						picks: PICKS,
						salt,
					}),
				),
			);
		}

		expect((await fetchRun(rpc, programId, runId))?.pool).toBe(FEE);
	});

	test("cancel and refund", async () => {
		const runId = crypto.randomUUID();
		await createRun(runId, FEE);

		const [a] = players as [TransactionSigner];
		await join(runId, a, randomSalt());

		// Refund before cancel fails.
		await expect(
			sendInstructions(rpc, admin, [
				await refundInstruction({ programId, runId, player: a.address }),
			]),
		).rejects.toThrow();

		await sendInstructions(rpc, admin, [
			await cancelRunInstruction({
				programId,
				runId,
				authority: admin.address,
			}),
		]);
		expect((await fetchRun(rpc, programId, runId))?.status).toBe("CANCELLED");

		const before = await balance(rpc, a.address);
		await sendInstructions(rpc, admin, [
			await refundInstruction({ programId, runId, player: a.address }),
		]);
		// The fee plus the Entry account's rent come back.
		expect((await balance(rpc, a.address)) - before).toBeGreaterThan(FEE);
		expect(await fetchEntry(rpc, programId, runId, a.address)).toBeNull();
	});

	test("a free Run: seal without paying, then anchor the result", async () => {
		const runId = crypto.randomUUID();
		const { endsAt } = await createRun(runId, 0n);
		const [a] = players as [TransactionSigner];

		const before = await balance(rpc, a.address);
		await join(runId, a, randomSalt());
		// Only the transaction fee and the Entry rent were spent.
		expect(before - (await balance(rpc, a.address))).toBeLessThan(SOL / 100n);

		await waitUntil(endsAt);
		await sendInstructions(rpc, admin, [
			await settleRunInstruction({
				programId,
				admin: admin.address,
				treasury,
				runId,
				resultHash: await sha256("free result"),
				prizes: [],
			}),
		]);
		expect((await fetchRun(rpc, programId, runId))?.status).toBe("SETTLED");
	});
});
