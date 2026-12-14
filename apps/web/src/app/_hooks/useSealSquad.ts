import { useSignAndSendTransaction } from "@privy-io/react-auth/solana";
import { getBase58Decoder } from "@solana/kit";
import type { ISealedPick } from "~/onchain/hashes";
import { buildSealTransaction } from "~/onchain/seal";
import type { TBlockhash } from "~/onchain/send";
import { api } from "~/trpc/react";
import { useTradeWallet } from "./useTradeWallet";

/** Turns wallet and network errors into something a new player can act on. */
export const sealErrorMessage = (error: unknown) => {
	const message = error instanceof Error ? error.message : String(error);

	if (/reject|cancel|denied|closed/i.test(message)) {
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

		const { blockhash, lastValidBlockHeight } = await utils.run.blockhash.fetch(
			undefined,
			{ staleTime: 0 },
		);

		const { salt, transaction } = await buildSealTransaction({
			...args,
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
