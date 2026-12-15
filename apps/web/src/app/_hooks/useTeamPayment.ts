import type { TPaymentQuote, TRunPaymentQuote } from "@coinclash/packages";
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
import { getAddMemoInstruction } from "@solana-program/memo";
import { getTransferSolInstruction } from "@solana-program/system";
import { api } from "../../trpc/react";
import { useTradeWallet } from "./useTradeWallet";

/**
 * The user cancelled or rejected the transaction in their wallet, so nothing
 * was signed or sent and the payment can safely be retried.
 */
export class PaymentCancelledError extends Error {
	constructor() {
		super("Payment cancelled in your wallet. You have not been charged.");
		this.name = "PaymentCancelledError";
	}
}

const USER_REJECTED_CODE = 4001;

const USER_REJECTED_MESSAGE =
	/user rejected|rejected the request|user denied|user cancel/i;

/** Wallets wrap rejections differently, so check the error and its causes. */
export const isUserRejection = (error: unknown): boolean => {
	let current: unknown = error;

	for (let depth = 0; depth < 5 && current; depth++) {
		if (typeof current !== "object") return false;

		const { code, message, cause } = current as {
			code?: unknown;
			message?: unknown;
			cause?: unknown;
		};

		if (code === USER_REJECTED_CODE) return true;

		if (typeof message === "string" && USER_REJECTED_MESSAGE.test(message)) {
			return true;
		}

		current = cause;
	}

	return false;
};

export const useTeamPayment = () => {
	const { signAndSendTransaction } = useSignAndSendTransaction();

	const { ready, isConnected, address, wallet } = useTradeWallet();

	const utils = api.useUtils();

	const executeTeamPayment = async ({
		quote,
	}: {
		quote: TPaymentQuote | TRunPaymentQuote;
	}) => {
		if (!wallet) {
			throw new Error("No Wallet found");
		}

		if (!ready || !isConnected) {
			throw new Error("Wallet is not connected or ready");
		}

		if (address !== quote.walletAddress) {
			throw new Error("Wallet address mismatch");
		}

		const now = Date.now();

		if (now >= quote.expiresAt) {
			throw new Error("Payment quote has expired");
		}

		if (!Number.isSafeInteger(quote.lamports) || quote.lamports <= 0) {
			throw new Error("Invalid payment amount");
		}

		try {
			const solAddress = solanaAddress(address);

			const signer = createNoopSigner(solAddress);

			const transferInstruction = getTransferSolInstruction({
				source: signer,
				amount: quote.lamports,
				destination: solanaAddress(quote.treasuryAddress),
			});

			const memoInstruction = getAddMemoInstruction({ memo: quote.quoteId });

			const { blockhash, lastValidBlockHeight } =
				await utils.wallet.getLatestBlockhash.fetch();

			const transactionMessage = createTransactionMessage({
				version: "legacy",
			});

			const messageWithFeePayer = setTransactionMessageFeePayer(
				solAddress,
				transactionMessage,
			);

			const messageWithLifetime = setTransactionMessageLifetimeUsingBlockhash(
				{
					blockhash,
					lastValidBlockHeight,
				},
				messageWithFeePayer,
			);

			const completeTransactionMessage = appendTransactionMessageInstructions(
				[transferInstruction, memoInstruction],
				messageWithLifetime,
			);

			const compiledTxns = compileTransaction(completeTransactionMessage);

			const encoder = getTransactionEncoder().encode(compiledTxns);

			const serializedTransaction = new Uint8Array(encoder);

			let signature: Uint8Array;

			try {
				({ signature } = await signAndSendTransaction({
					transaction: serializedTransaction,
					chain: "solana:devnet",
					wallet,
				}));
			} catch (error) {
				// Only an explicit rejection proves nothing was sent. Any other
				// failure here may have happened after broadcast.
				if (isUserRejection(error)) {
					throw new PaymentCancelledError();
				}

				throw error;
			}

			const base58Sign = getBase58Decoder().decode(signature);

			return base58Sign;
		} catch (error) {
			console.log(error);

			if (error instanceof PaymentCancelledError) {
				throw error;
			}

			throw new Error("Error in executing payment");
		}
	};

	return { executeTeamPayment };
};
