import { signature } from "@solana/kit";
import { solanaRpc } from "./client";

export const getLatestBlockhash = async () => {
	const { value } = await solanaRpc.getLatestBlockhash().send();

	return {
		blockhash: value.blockhash,
		lastValidBlockHeight: value.lastValidBlockHeight,
	};
};

export const getTransactionDetails = async (sign: string) => {
	const solaSign = signature(sign);

	return await solanaRpc
		.getTransaction(solaSign, {
			commitment: "finalized",
			encoding: "jsonParsed",
			maxSupportedTransactionVersion: 0,
		})
		.send();
};
