import { address } from "@solana/kit";
import { solanaRpc } from "./client";
import { LAMPORTS_PER_SOL } from "./constants";

export const getWalletBalance = async (walletAddress: string) => {
	const solanaAddress = address(walletAddress);

	const { value } = await solanaRpc.getBalance(solanaAddress).send();

	const balance = Number(value) / Number(LAMPORTS_PER_SOL);

	return balance;
};
