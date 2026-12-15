import { useSignAndSendTransaction } from "@privy-io/react-auth/solana";
import { getBase58Decoder } from "@solana/kit";
import type { ISealedPick } from "~/onchain/hashes";
import { buildSealTransaction } from "~/onchain/seal";
import type { TBlockhash } from "~/onchain/send";
import { api } from "~/trpc/react";
import { useTradeWallet } from "./useTradeWallet";

const USER_REJECTED_CODE = 4001;

const USER_REJECTED_MESSAGE =
	/user rejected|rejected the request|user denied|user cancel|cancelled|closed/i;

/**
 * True when the player rejected the transaction in their wallet, so nothing was
 * signed or sent. Wallets wrap rejections differently, so the error and its
 * causes are checked (from harry-sketch's payment flow).
 */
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

/** Turns wallet and network errors into something a new player can act on. */
export const sealErrorMessage = (error: unknown) => {
	const message = error instanceof Error ? error.message : String(error);

	if (isUserRejection(error)) {
		return "You cancelled in your wallet. Nothing was charged.";
	}
	if (/insufficient|lamports|0x1\b|debit/i.test(message)) {
		return "Not enough devnet SOL in your wallet. Get free devnet SOL below, then try again.";
	}
	if (/BellHasRung|0x1776/i.test(message)) {
		return "The bell has rung: squads are locked.";
	}
	return message.length > 160
		? "The Solana transaction failed. Try again."
		: message;
};

/**
 * Signs the lock-in transaction with the player's Privy wallet on devnet and
 * returns what the server needs to check it.
 */
export const useSealSquad = () => {
	const { signAndSendTransaction } = useSignAndSendTransaction();
	const { wallet, address } = useTradeWallet();
	const utils = api.useUtils();

	return async (args: {
		programId: string;
		runId: string;
		picks: readonly ISealedPick[];
		joined: boolean;
	}) => {
		if (!wallet || !address) throw new Error("Connect your wallet first");

		// Trust the chain over the page: a payment that landed while saving
		// failed means this wallet is already in, and only needs an update.
		const onchainEntry = await utils.run.myOnchainEntry
			.fetch({ runId: args.runId }, { staleTime: 0 })
			.catch(() => null);
		const joined = onchainEntry ? onchainEntry.exists : args.joined;

		const { blockhash, lastValidBlockHeight } = await utils.run.blockhash.fetch(
			undefined,
			{ staleTime: 0 },
		);

		const { salt, transaction } = await buildSealTransaction({
			...args,
			joined,
			player: address,
			blockhash: {
				blockhash,
				lastValidBlockHeight: BigInt(lastValidBlockHeight),
			} as TBlockhash,
		});

		const { signature } = await signAndSendTransaction({
			transaction,
			chain: "solana:devnet",
			wallet,
		});

		return { salt, signature: getBase58Decoder().decode(signature) };
	};
};
