import { createSolanaRpc, createSolanaRpcSubscriptions } from "@solana/kit";
import { env } from "~/env";

export const solanaRpc = createSolanaRpc(env.SOLANA_RPC_URL);

export const solanaRpcSubscripiton = createSolanaRpcSubscriptions(
	env.SOLANA_WSS_RPC_URL,
);
