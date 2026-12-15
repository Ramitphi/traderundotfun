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

/** Where a sent transaction stands: null until the cluster has seen it. */
export const getSignatureStatus = async (sign: string) => {
	const { value } = await solanaRpc
		.getSignatureStatuses([signature(sign)], {
			searchTransactionHistory: true,
		})
		.send();

	const status = value[0];

	if (!status) return null;

	return {
		confirmationStatus: status.confirmationStatus,
		failed: status.err !== null,
	};
};
