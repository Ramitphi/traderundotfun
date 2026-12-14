import { type Address, address } from "@solana/kit";
import { type ISealedPick, randomSalt, squadCommitment } from "./hashes";
import { joinRunInstruction, updateSquadInstruction } from "./program";
import { buildWalletTransaction, type TBlockhash } from "./send";

/**
 * The transaction a player's wallet signs at lock-in: join_run the first time
 * (which also pays the entry fee of a staked Run), update_squad after that.
 * Returns the unsigned transaction and the salt to send to the server with
 * the signature. No wallet library involved, so it can be tested with a plain key.
 */
export const buildSealTransaction = async (args: {
	programId: string;
	runId: string;
	player: string;
	picks: readonly ISealedPick[];
	/** The wallet already has an Entry in this Run on chain. */
	joined: boolean;
	blockhash: TBlockhash;
}) => {
	const salt = randomSalt();
	const player = address(args.player) as Address;

	const commitment = await squadCommitment({
		runId: args.runId,
		player,
		picks: args.picks,
		salt,
	});

	const build = args.joined ? updateSquadInstruction : joinRunInstruction;

	const instruction = await build({
		programId: address(args.programId),
		runId: args.runId,
		player,
		commitment,
	});

	return {
		salt,
		transaction: buildWalletTransaction(player, [instruction], args.blockhash),
	};
};

export const LAMPORTS_PER_SOL = 1_000_000_000;

/** "0.1" for 100000000 lamports. */
export const solLabel = (lamports: string | bigint | number) =>
	(Number(lamports) / LAMPORTS_PER_SOL).toLocaleString("en-US", {
		maximumFractionDigits: 4,
	});

export const explorerTx = (signature: string, cluster = "devnet") =>
	`https://explorer.solana.com/tx/${signature}?cluster=${cluster}`;

export const explorerAccount = (account: string, cluster = "devnet") =>
	`https://explorer.solana.com/address/${account}?cluster=${cluster}`;
