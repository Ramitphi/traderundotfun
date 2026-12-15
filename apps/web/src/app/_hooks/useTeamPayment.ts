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

			const { signature } = await signAndSendTransaction({
				transaction: serializedTransaction,
				chain: "solana:devnet",
				wallet,
			});

			const base58Sign = getBase58Decoder().decode(signature);

			return base58Sign;
		} catch (error) {
			console.log(error);
			throw new Error("Error in executing payment");
		}
	};

	return { executeTeamPayment };
};
