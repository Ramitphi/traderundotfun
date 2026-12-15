/**
 * Creates the house wallet for on-chain Runs, on your own computer.
 *
 *   bun scripts/onchain-keygen.ts [file]      (default: ./house-keypair.json)
 *
 * Writes the secret key to the file (readable only by you) and prints only
 * the public address. Paste the file's contents into Vercel as
 * ONCHAIN_HOUSE_SECRET; never paste it into chat or commit it.
 */
import { generateKeyPairSync } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
import { getAddressDecoder } from "@solana/kit";

const file = process.argv[2] ?? "house-keypair.json";

if (existsSync(file)) {
	console.error(`${file} already exists; not overwriting it.`);
	process.exit(1);
}

const { privateKey, publicKey } = generateKeyPairSync("ed25519");

// Raw 32-byte seed and public key, in the solana-keygen 64-byte format.
const seed = privateKey.export({ format: "der", type: "pkcs8" }).subarray(-32);
const pub = publicKey.export({ format: "der", type: "spki" }).subarray(-32);

writeFileSync(file, JSON.stringify([...seed, ...pub]), { mode: 0o600 });

console.log(`House wallet address: ${getAddressDecoder().decode(pub)}`);
console.log(`Secret key saved to ${file} (keep it private).`);
