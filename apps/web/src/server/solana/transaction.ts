import { solanaRpc } from "./client";

export const getLatestBlockhash = async () => {
	const { value } = await solanaRpc.getLatestBlockhash().send();

	return {
		blockhash: value.blockhash,
		lastValidBlockHeight: value.lastValidBlockHeight,
	};
};
