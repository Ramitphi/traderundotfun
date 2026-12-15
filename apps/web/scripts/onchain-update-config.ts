/**
 * Changes the program's admin (house) or treasury. Signed by the current admin.
 *
 *   bun scripts/onchain-update-config.ts <rpc-url> <program-id> <admin-keypair.json> [--admin <address>] [--treasury <address>]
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
	updateConfigInstruction,
} from "../src/onchain/program";
import { sendInstructions } from "../src/onchain/send";

const [rpcUrl, programIdText, adminPath, ...rest] = process.argv.slice(2);
const flag = (name: string) => {
	const index = rest.indexOf(name);
	return index >= 0 ? rest[index + 1] : undefined;
};
const newAdmin = flag("--admin");
const treasury = flag("--treasury");

if (!rpcUrl || !programIdText || !adminPath || (!newAdmin && !treasury)) {
	console.error(
		"usage: bun scripts/onchain-update-config.ts <rpc-url> <program-id> <admin-keypair.json> [--admin <address>] [--treasury <address>]",
	);
	process.exit(1);
}

const rpc = createSolanaRpc(rpcUrl);
const programId = address(programIdText);
const admin = await createKeyPairSignerFromBytes(
	Uint8Array.from(JSON.parse(readFileSync(adminPath, "utf8"))),
);

const signature = await sendInstructions(rpc, admin, [
	await updateConfigInstruction({
		programId,
		admin: admin.address,
		newAdmin: newAdmin ? address(newAdmin) : null,
		treasury: treasury ? address(treasury) : null,
	}),
]);

const { value } = await rpc
	.getAccountInfo(await findConfigAddress(programId), { encoding: "base64" })
	.send();
const config = decodeConfig(
	new Uint8Array(Buffer.from(value?.data[0] ?? "", "base64")),
);

console.log("Updated:", signature);
console.log("  admin (house):", config.admin);
console.log("  treasury:     ", config.treasury);
console.log("  house share:  ", `${config.feeBps / 100}%`);
