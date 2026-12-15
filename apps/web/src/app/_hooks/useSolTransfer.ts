import { useSignAndSendTransaction } from "@privy-io/react-auth/solana";
import {
	appendTransactionMessageInstructions,
	compileTransaction,
	createNoopSigner,
	createTransactionMessage,
	getBase58Decoder,
	getTransactionEncoder,
	setTransactionMessageFeePayer,
	setTransactionMessageLifetimeUsingBlockhash,
	address as solanaAddress,
} from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";
import { api } from "~/trpc/react";
import { isUserRejection } from "./useTeamPayment";
import { useTradeWallet } from "./useTradeWallet";

export const LAMPORTS_PER_SOL = 1_000_000_000n;

/** One signature on a plain transfer costs the base fee. */
export const TRANSFER_FEE_LAMPORTS = 5_000n;

/** The rent-exempt minimum for an account with no data. */
export const RENT_EXEMPT_MIN_LAMPORTS = 890_880n;

const CONFIRM_TIMEOUT_MS = 60_000;
const CONFIRM_POLL_MS = 1_500;

export class TransferCancelledError extends Error {
	constructor() {
		super("Transfer cancelled in your wallet. Nothing was sent.");
		this.name = "TransferCancelledError";
	}
}

/** "1.5" → 1_500_000_000n. Null when the text is not a SOL amount. */
export const parseSolToLamports = (value: string): bigint | null => {
	const text = value.trim();

	if (!/^(\d+\.?\d{0,9}|\.\d{1,9})$/.test(text)) return null;

	const [whole = "", fraction = ""] = text.split(".");

	return (
		BigInt(whole || "0") * LAMPORTS_PER_SOL +
		BigInt(fraction.padEnd(9, "0"))
	);
};

export const formatLamports = (lamports: bigint) => {
	const whole = lamports / LAMPORTS_PER_SOL;
	const fraction = (lamports % LAMPORTS_PER_SOL)
		.toString()
		.padStart(9, "0")
		.replace(/0+$/, "");

	return fraction ? `${whole}.${fraction}` : whole.toString();
};

export const solToLamports = (sol: number) =>
	BigInt(Math.round(sol * Number(LAMPORTS_PER_SOL)));

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export type TTransferStage = "signing" | "confirming";

export const useSolTransfer = () => {
	const { signAndSendTransaction } = useSignAndSendTransaction();

	const { ready, isConnected, address, wallet } = useTradeWallet();

	const utils = api.useUtils();

	/** Signs and sends the transfer, then waits until devnet confirms it. */
	const transferSol = async ({
		recipient,
		lamports,
		onStage,
	}: {
		recipient: string;
		lamports: bigint;
		onStage?: (stage: TTransferStage, signature?: string) => void;
	}) => {
		if (!wallet || !address || !ready || !isConnected) {
			throw new Error("Wallet is not connected");
		}

		if (lamports <= 0n) {
			throw new Error("Invalid transfer amount");
		}

		onStage?.("signing");

		const source = solanaAddress(address);
		const signer = createNoopSigner(source);

		const { blockhash, lastValidBlockHeight } =
			await utils.wallet.getLatestBlockhash.fetch(undefined, {
				staleTime: 0,
			});

		const message = appendTransactionMessageInstructions(
			[
				getTransferSolInstruction({
					source: signer,
					destination: solanaAddress(recipient),
					amount: lamports,
				}),
			],
			setTransactionMessageLifetimeUsingBlockhash(
				{ blockhash, lastValidBlockHeight },
				setTransactionMessageFeePayer(
					source,
					createTransactionMessage({ version: "legacy" }),
				),
			),
		);

		const transaction = new Uint8Array(
			getTransactionEncoder().encode(compileTransaction(message)),
		);

		let rawSignature: Uint8Array;

		try {
			({ signature: rawSignature } = await signAndSendTransaction({
				transaction,
				chain: "solana:devnet",
				wallet,
			}));
		} catch (error) {
			if (isUserRejection(error)) throw new TransferCancelledError();

			throw error;
		}

		const signature = getBase58Decoder().decode(rawSignature);

		onStage?.("confirming", signature);

		const deadline = Date.now() + CONFIRM_TIMEOUT_MS;

		while (Date.now() < deadline) {
			const status = await utils.wallet.getSignatureStatus
				.fetch({ signature }, { staleTime: 0 })
				.catch(() => null);

			if (status?.failed) {
				throw Object.assign(new Error("Transaction failed on devnet"), {
					signature,
				});
			}

			if (
				status?.confirmationStatus === "confirmed" ||
				status?.confirmationStatus === "finalized"
			) {
				await utils.wallet.getBalance.invalidate();

				return signature;
			}

			await wait(CONFIRM_POLL_MS);
		}

		throw Object.assign(
			new Error(
				"Timed out waiting for confirmation. Check the explorer for its status.",
			),
			{ signature },
		);
	};

	return { transferSol };
};
