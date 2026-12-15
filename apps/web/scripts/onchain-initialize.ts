/**
 * One-time setup after deploying the program: names the house wallet (admin)
 * and the treasury, with a 20% house share. Must be signed by the program's
 * upgrade authority (the key that deployed it).
 *
 *   bun scripts/onchain-initialize.ts <rpc-url> <program-id> <deployer-keypair.json> <house-address> <treasury-address>
 *
 * Prints only public addresses and the transaction signature.
 */
import { readFileSync } from "node:fs";
import {
	address,
	createKeyPairSignerFromBytes,
	createSolanaRpc,
} from "@solana/kit";
import {
	decodeConfig,
	findConfigAddress,
	initializeInstruction,
} from "../src/onchain/program";
import { sendInstructions } from "../src/onchain/send";

const [rpcUrl, programId, deployerPath, house, treasury] =
	process.argv.slice(2);

if (!rpcUrl || !programId || !deployerPath || !house || !treasury) {
	console.error(
		"usage: bun scripts/onchain-initialize.ts <rpc-url> <program-id> <deployer-keypair.json> <house-address> <treasury-address>",
	);
	process.exit(1);
}

const rpc = createSolanaRpc(rpcUrl);
const deployer = await createKeyPairSignerFromBytes(
	Uint8Array.from(JSON.parse(readFileSync(deployerPath, "utf8"))),
);

const signature = await sendInstructions(rpc, deployer, [
	await initializeInstruction({
		programId: address(programId),
		authority: deployer.address,
		admin: address(house),
		treasury: address(treasury),
	}),
]);

const { value } = await rpc
	.getAccountInfo(await findConfigAddress(address(programId)), {
		encoding: "base64",
	})
	.send();
const config = decodeConfig(
	new Uint8Array(Buffer.from(value?.data[0] ?? "", "base64")),
);

console.log("Initialized:", signature);
console.log("  admin (house):", config.admin);
console.log("  treasury:     ", config.treasury);
console.log("  house share:  ", `${config.feeBps / 100}%`);
