import "server-only";

import {
	type Address,
	address,
	createKeyPairSignerFromBytes,
	createSolanaRpc,
	getBase58Encoder,
	type KeyPairSigner,
} from "@solana/kit";
import { env } from "~/env";
import { serverRpcUrl } from "~/onchain/network";
import { decodeConfig, findConfigAddress } from "~/onchain/program";
import type { TSolanaRpc } from "~/onchain/send";

export const SOLANA_CLUSTER = "devnet";

export interface IHouse {
	programId: Address;
	signer: KeyPairSigner;
	rpc: TSolanaRpc;
}

const parseSecret = (secret: string) => {
	const trimmed = secret.trim();

	const bytes = trimmed.startsWith("[")
		? Uint8Array.from(JSON.parse(trimmed) as number[])
		: new Uint8Array(getBase58Encoder().encode(trimmed));

	if (bytes.length !== 64) throw new Error("House secret must be 64 bytes");

	return bytes;
};

let house: Promise<IHouse | null> | null = null;

/**
 * The house wallet and program, or null when on-chain features are not
 * configured. A broken configuration is logged once and treated as off, so it
 * can never block the off-chain game.
 */
export const getHouse = () => {
	house ??= (async () => {
		const programId = env.ONCHAIN_PROGRAM_ID;
		const secret = env.ONCHAIN_HOUSE_SECRET;
		const rpcUrl = serverRpcUrl();

		if (!programId || !secret || !rpcUrl) return null;

		try {
			return {
				programId: address(programId),
				signer: await createKeyPairSignerFromBytes(parseSecret(secret)),
				rpc: createSolanaRpc(rpcUrl),
			};
		} catch (error) {
			console.error("[onchain] configuration is invalid; staying off-chain", {
				message: error instanceof Error ? error.message : "unknown",
			});
			return null;
		}
	})();

	return house;
};

/** The treasury and fee as recorded in the program's config account. */
export const readConfig = async ({ rpc, programId }: IHouse) => {
	const { value } = await rpc
		.getAccountInfo(await findConfigAddress(programId), {
			encoding: "base64",
			commitment: "confirmed",
		})
		.send();

	if (!value) throw new Error("The program has not been initialized");

	return decodeConfig(new Uint8Array(Buffer.from(value.data[0], "base64")));
};
