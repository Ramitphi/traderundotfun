import {
	type Address,
	appendTransactionMessageInstructions,
	type Base58EncodedBytes,
	compileTransaction,
	createNoopSigner,
	createTransactionMessage,
	getBase64EncodedWireTransaction,
	getBase64Encoder,
	getSignatureFromTransaction,
	getTransactionEncoder,
	type Instruction,
	type Rpc,
	type Signature,
	type SolanaRpcApi,
	setTransactionMessageFeePayer,
	setTransactionMessageFeePayerSigner,
	setTransactionMessageLifetimeUsingBlockhash,
	signTransactionMessageWithSigners,
	type TransactionSigner,
} from "@solana/kit";
import {
	ACCOUNT_DISCRIMINATORS,
	decodeEntry,
	decodeRun,
	findEntryAddress,
	findRunAddress,
} from "./program";

export type TSolanaRpc = Rpc<SolanaRpcApi>;

export type TBlockhash = Awaited<
	ReturnType<ReturnType<TSolanaRpc["getLatestBlockhash"]>["send"]>
>["value"];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const isRateLimited = (error: unknown) =>
	typeof error === "object" &&
	error !== null &&
	((error as { context?: { statusCode?: number } }).context?.statusCode ===
		429 ||
		/429|Too Many Requests/.test(String((error as Error).message)));

/**
 * Runs an RPC call, waiting and retrying when the node answers 429 Too Many
 * Requests (the public devnet endpoint rate-limits). A rate-limited request
 * was not processed, so repeating it is safe, including sendTransaction,
 * which is idempotent for the same signed transaction anyway.
 */
export const withRpcRetry = async <T>(call: () => Promise<T>, attempts = 6) => {
	for (let attempt = 0; ; attempt++) {
		try {
			return await call();
		} catch (error) {
			if (!isRateLimited(error) || attempt >= attempts - 1) throw error;
			await sleep(1000 * 2 ** attempt);
		}
	}
};

/** Waits until a transaction is confirmed. Throws if it failed or did not land in time. */
export const confirmSignature = async (
	rpc: TSolanaRpc,
	signature: Signature,
	timeoutMs = 45_000,
) => {
	const deadline = Date.now() + timeoutMs;

	while (Date.now() < deadline) {
		const { value } = await withRpcRetry(() =>
			rpc
				.getSignatureStatuses([signature], { searchTransactionHistory: true })
				.send(),
		);

		const status = value[0];

		if (status?.err) {
			throw new Error(
				`Transaction ${signature} failed: ${JSON.stringify(status.err, (_, v) => (typeof v === "bigint" ? v.toString() : v))}`,
			);
		}

		if (
			status?.confirmationStatus === "confirmed" ||
			status?.confirmationStatus === "finalized"
		) {
			return signature;
		}

		await sleep(1200);
	}

	throw new Error(`Transaction ${signature} was not confirmed in time`);
};

/** Signs with a key held here (the house wallet, or a test wallet), sends and confirms. */
export const sendInstructions = async (
	rpc: TSolanaRpc,
	payer: TransactionSigner,
	instructions: Instruction[],
) => {
	const { value: blockhash } = await withRpcRetry(() =>
		rpc.getLatestBlockhash().send(),
	);

	const message = appendTransactionMessageInstructions(
		instructions,
		setTransactionMessageLifetimeUsingBlockhash(
			blockhash,
			setTransactionMessageFeePayerSigner(
				payer,
				createTransactionMessage({ version: 0 }),
			),
		),
	);

	const transaction = await signTransactionMessageWithSigners(message);
	const signature = getSignatureFromTransaction(transaction);

	await withRpcRetry(() =>
		rpc
			.sendTransaction(getBase64EncodedWireTransaction(transaction), {
				encoding: "base64",
				preflightCommitment: "confirmed",
			})
			.send(),
	);

	return confirmSignature(rpc, signature);
};

/**
 * An unsigned transaction, serialized for a wallet (Privy) to sign and send.
 * The wallet is the fee payer and the only signer.
 */
export const buildWalletTransaction = (
	feePayer: Address,
	instructions: Instruction[],
	blockhash: TBlockhash,
) => {
	const message = appendTransactionMessageInstructions(
		instructions,
		setTransactionMessageLifetimeUsingBlockhash(
			blockhash,
			setTransactionMessageFeePayer(
				createNoopSigner(feePayer).address,
				createTransactionMessage({ version: "legacy" }),
			),
		),
	);

	return new Uint8Array(
		getTransactionEncoder().encode(compileTransaction(message)),
	);
};

const readAccount = async (rpc: TSolanaRpc, account: Address) => {
	const { value } = await withRpcRetry(() =>
		rpc
			.getAccountInfo(account, { encoding: "base64", commitment: "confirmed" })
			.send(),
	);

	if (!value) return null;

	return getBase64Encoder().encode(value.data[0]);
};

export const fetchRun = async (
	rpc: TSolanaRpc,
	programId: Address,
	runId: string,
) => {
	const data = await readAccount(rpc, await findRunAddress(programId, runId));
	return data ? decodeRun(data) : null;
};

export const fetchEntry = async (
	rpc: TSolanaRpc,
	programId: Address,
	runId: string,
	player: Address,
) => {
	const run = await findRunAddress(programId, runId);
	const data = await readAccount(
		rpc,
		await findEntryAddress(programId, run, player),
	);
	return data ? decodeEntry(data) : null;
};

/** Size of an Entry account: 8-byte discriminator + run, player, commitment, prize, claimed, sealedAt, bump. */
const ENTRY_ACCOUNT_SIZE = 8 + 32 + 32 + 32 + 8 + 1 + 8 + 1;

/** Every Entry account in a Run, read from chain: who paid, and their prize. */
export const fetchRunEntries = async (
	rpc: TSolanaRpc,
	programId: Address,
	runId: string,
	attempts = 6,
) => {
	const run = await findRunAddress(programId, runId);

	const accounts = await withRpcRetry(
		() =>
			rpc
				.getProgramAccounts(programId, {
					encoding: "base64",
					commitment: "confirmed",
					filters: [
						{ dataSize: BigInt(ENTRY_ACCOUNT_SIZE) },
						{
							memcmp: {
								offset: 8n,
								// An address is its own base58 encoding.
								bytes: run as unknown as Base58EncodedBytes,
								encoding: "base58",
							},
						},
					],
				})
				.send(),
		attempts,
	);

	return accounts.flatMap(({ account }) => {
		const data = getBase64Encoder().encode(account.data[0]);
		if (!ACCOUNT_DISCRIMINATORS.Entry.every((byte, i) => data[i] === byte)) {
			return [];
		}
		return [decodeEntry(data)];
	});
};
