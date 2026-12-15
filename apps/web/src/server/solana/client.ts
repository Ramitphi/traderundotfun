import { createSolanaRpc, createSolanaRpcSubscriptions } from "@solana/kit";
import { serverRpcUrl, serverWssUrl } from "~/onchain/network";

export const solanaRpc = createSolanaRpc(serverRpcUrl());

export const solanaRpcSubscripiton = createSolanaRpcSubscriptions(
	serverWssUrl(),
);
