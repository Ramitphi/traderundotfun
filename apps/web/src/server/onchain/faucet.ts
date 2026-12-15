import "server-only";

import { address, lamports } from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";
import { sendInstructions } from "~/onchain/send";
import { getHouse } from "./house";

const SOL = 1_000_000_000n;

/** What one top-up sends, and the balance below which a wallet may ask. */
export const TOP_UP_LAMPORTS = SOL / 4n;
const TOP_UP_BELOW = (SOL * 15n) / 100n;
/** The house keeps this much for creating and settling Runs. */
const HOUSE_RESERVE = SOL / 2n;
const COOLDOWN_MS = 10 * 60_000;

const recent = new Map<string, number>();
/** Top-ups per server instance per hour, so a flood of new accounts cannot drain the house. */
const MAX_PER_HOUR = 40;
let hourly: number[] = [];

export class FaucetError extends Error {}

/**
 * Sends a little devnet SOL (no real value) from the house wallet so a new
 * player can pay entry fees and network fees without finding a faucet.
 */
export const topUpDevnetSol = async (wallet: string) => {
	const house = await getHouse();
	if (!house) throw new FaucetError("Solana features are switched off");

	const last = recent.get(wallet) ?? 0;
	if (Date.now() - last < COOLDOWN_MS) {
		throw new FaucetError(
			"You were just topped up. Try again in a few minutes.",
		);
	}

	const player = address(wallet);

	const { value: playerBalance } = await house.rpc
		.getBalance(player, { commitment: "confirmed" })
		.send();

	if (playerBalance >= TOP_UP_BELOW) {
		throw new FaucetError("Your wallet already has enough devnet SOL to play.");
	}

	const { value: houseBalance } = await house.rpc
		.getBalance(house.signer.address, { commitment: "confirmed" })
		.send();

	if (houseBalance < HOUSE_RESERVE + TOP_UP_LAMPORTS) {
		throw new FaucetError(
			"The house is out of devnet SOL. Use faucet.solana.com, then try again.",
		);
	}

	hourly = hourly.filter((at) => at > Date.now() - 60 * 60_000);
	if (hourly.length >= MAX_PER_HOUR) {
		throw new FaucetError(
			"Too many top-ups this hour. Use faucet.solana.com, then try again.",
		);
	}
	hourly.push(Date.now());
	recent.set(wallet, Date.now());

	const signature = await sendInstructions(house.rpc, house.signer, [
		getTransferSolInstruction({
			source: house.signer,
			destination: player,
			amount: lamports(TOP_UP_LAMPORTS),
		}),
	]);

	return { signature, lamports: TOP_UP_LAMPORTS.toString() };
};

export const latestBlockhash = async () => {
	const house = await getHouse();
	if (!house) throw new FaucetError("Solana features are switched off");

	const { value } = await house.rpc
		.getLatestBlockhash({ commitment: "confirmed" })
		.send();

	return {
		blockhash: value.blockhash as string,
		lastValidBlockHeight: value.lastValidBlockHeight.toString(),
	};
};
