/**
 * Client for the trade_run Solana program (onchain/programs/trade_run).
 *
 * Plain functions with no wallet, Privy or server dependency, so the browser,
 * the server and the tests all build exactly the same instructions.
 */
import {
	AccountRole,
	type Address,
	address,
	fixDecoderSize,
	fixEncoderSize,
	getAddressDecoder,
	getAddressEncoder,
	getArrayEncoder,
	getBooleanDecoder,
	getBytesDecoder,
	getBytesEncoder,
	getI64Decoder,
	getI64Encoder,
	getOptionEncoder,
	getProgramDerivedAddress,
	getStructDecoder,
	getStructEncoder,
	getU8Decoder,
	getU16Decoder,
	getU16Encoder,
	getU32Decoder,
	getU32Encoder,
	getU64Decoder,
	getU64Encoder,
	type Instruction,
	type ReadonlyUint8Array,
} from "@solana/kit";

export const SYSTEM_PROGRAM = address("11111111111111111111111111111111");
export const BPF_UPGRADEABLE_LOADER = address(
	"BPFLoaderUpgradeab1e11111111111111111111111",
);

/** The house share the program allows at most, and the default: 20%. */
export const DEFAULT_FEE_BPS = 2000;

/** Anchor's 8-byte prefixes: sha256("global:<instruction>") and sha256("account:<Type>"). */
const IX = {
	initialize: [175, 175, 109, 31, 13, 152, 155, 237],
	updateConfig: [29, 158, 252, 191, 10, 83, 219, 99],
	createRun: [195, 241, 245, 139, 101, 109, 209, 237],
	joinRun: [72, 160, 125, 102, 106, 134, 246, 75],
	updateSquad: [128, 6, 227, 125, 9, 80, 69, 30],
	settleRun: [131, 162, 190, 83, 221, 20, 93, 149],
	claimPrize: [157, 233, 139, 121, 246, 62, 234, 235],
	cancelRun: [216, 52, 168, 168, 53, 110, 75, 132],
	refund: [2, 96, 183, 251, 63, 208, 46, 46],
} as const;

const ACCOUNT = {
	Config: [155, 12, 170, 224, 30, 250, 204, 130],
	Run: [199, 54, 155, 86, 235, 115, 246, 189],
	Entry: [63, 18, 152, 113, 215, 246, 221, 250],
} as const;

export const ACCOUNT_DISCRIMINATORS = ACCOUNT;
export const INSTRUCTION_DISCRIMINATORS = IX;

const textEncoder = new TextEncoder();
const addressEncoder = getAddressEncoder();

const bytes32 = fixEncoderSize(getBytesEncoder(), 32);
const bytes16 = fixEncoderSize(getBytesEncoder(), 16);

const withDiscriminator = (
	discriminator: readonly number[],
	body: ReadonlyUint8Array = new Uint8Array(),
) => {
	const data = new Uint8Array(8 + body.length);
	data.set(discriminator, 0);
	data.set(body, 8);
	return data;
};

const signer = (value: Address) => ({
	address: value,
	role: AccountRole.WRITABLE_SIGNER,
});
const readonlySigner = (value: Address) => ({
	address: value,
	role: AccountRole.READONLY_SIGNER,
});
const writable = (value: Address) => ({
	address: value,
	role: AccountRole.WRITABLE,
});
const readonly = (value: Address) => ({
	address: value,
	role: AccountRole.READONLY,
});

// --- Addresses ------------------------------------------------------------------

/** A Run's id on chain is its database UUID as 16 bytes. */
export const uuidToBytes = (uuid: string) => {
	const hex = uuid.replace(/-/g, "");

	if (!/^[0-9a-f]{32}$/i.test(hex)) throw new Error(`Not a UUID: ${uuid}`);

	return Uint8Array.from(hex.match(/../g) ?? [], (pair) =>
		Number.parseInt(pair, 16),
	);
};

export const findConfigAddress = async (programId: Address) =>
	(
		await getProgramDerivedAddress({
			programAddress: programId,
			seeds: [textEncoder.encode("config")],
		})
	)[0];

export const findRunAddress = async (programId: Address, runId: string) =>
	(
		await getProgramDerivedAddress({
			programAddress: programId,
			seeds: [textEncoder.encode("run"), uuidToBytes(runId)],
		})
	)[0];

export const findEntryAddress = async (
	programId: Address,
	run: Address,
	player: Address,
) =>
	(
		await getProgramDerivedAddress({
			programAddress: programId,
			seeds: [
				textEncoder.encode("entry"),
				addressEncoder.encode(run),
				addressEncoder.encode(player),
			],
		})
	)[0];

export const findProgramDataAddress = async (programId: Address) =>
	(
		await getProgramDerivedAddress({
			programAddress: BPF_UPGRADEABLE_LOADER,
			seeds: [addressEncoder.encode(programId)],
		})
	)[0];

// --- Instructions ---------------------------------------------------------------

type Ix = Instruction;

export const initializeInstruction = async (args: {
	programId: Address;
	authority: Address;
	admin: Address;
	treasury: Address;
	feeBps?: number;
}): Promise<Ix> => {
	const body = getStructEncoder([
		["admin", getAddressEncoder()],
		["treasury", getAddressEncoder()],
		["feeBps", getU16Encoder()],
	]).encode({
		admin: args.admin,
		treasury: args.treasury,
		feeBps: args.feeBps ?? DEFAULT_FEE_BPS,
	});

	return {
		programAddress: args.programId,
		accounts: [
			writable(await findConfigAddress(args.programId)),
			signer(args.authority),
			readonly(args.programId),
			readonly(await findProgramDataAddress(args.programId)),
			readonly(SYSTEM_PROGRAM),
		],
		data: withDiscriminator(IX.initialize, body),
	};
};

export const updateConfigInstruction = async (args: {
	programId: Address;
	admin: Address;
	newAdmin?: Address | null;
	treasury?: Address | null;
	feeBps?: number | null;
}): Promise<Ix> => {
	const body = getStructEncoder([
		["admin", getOptionEncoder(getAddressEncoder())],
		["treasury", getOptionEncoder(getAddressEncoder())],
		["feeBps", getOptionEncoder(getU16Encoder())],
	]).encode({
		admin: args.newAdmin ?? null,
		treasury: args.treasury ?? null,
		feeBps: args.feeBps ?? null,
	});

	return {
		programAddress: args.programId,
		accounts: [
			writable(await findConfigAddress(args.programId)),
			readonlySigner(args.admin),
		],
		data: withDiscriminator(IX.updateConfig, body),
	};
};

export const createRunInstruction = async (args: {
	programId: Address;
	admin: Address;
	runId: string;
	boardHash: Uint8Array;
	startsAt: Date;
	endsAt: Date;
	entryFeeLamports: bigint;
	maxPlayers: number;
}): Promise<Ix> => {
	const body = getStructEncoder([
		["runId", bytes16],
		["boardHash", bytes32],
		["startsAt", getI64Encoder()],
		["endsAt", getI64Encoder()],
		["entryFee", getU64Encoder()],
		["maxPlayers", getU32Encoder()],
	]).encode({
		runId: uuidToBytes(args.runId),
		boardHash: args.boardHash,
		startsAt: BigInt(Math.floor(args.startsAt.getTime() / 1000)),
		endsAt: BigInt(Math.floor(args.endsAt.getTime() / 1000)),
		entryFee: args.entryFeeLamports,
		maxPlayers: args.maxPlayers,
	});

	return {
		programAddress: args.programId,
		accounts: [
			readonly(await findConfigAddress(args.programId)),
			writable(await findRunAddress(args.programId, args.runId)),
			signer(args.admin),
			readonly(SYSTEM_PROGRAM),
		],
		data: withDiscriminator(IX.createRun, body),
	};
};

/** Enters a Run with a sealed squad; pays the entry fee from the player's wallet. */
export const joinRunInstruction = async (args: {
	programId: Address;
	runId: string;
	player: Address;
	commitment: Uint8Array;
}): Promise<Ix> => {
	const run = await findRunAddress(args.programId, args.runId);

	return {
		programAddress: args.programId,
		accounts: [
			writable(run),
			writable(await findEntryAddress(args.programId, run, args.player)),
			signer(args.player),
			readonly(SYSTEM_PROGRAM),
		],
		data: withDiscriminator(IX.joinRun, bytes32.encode(args.commitment)),
	};
};

export const updateSquadInstruction = async (args: {
	programId: Address;
	runId: string;
	player: Address;
	commitment: Uint8Array;
}): Promise<Ix> => {
	const run = await findRunAddress(args.programId, args.runId);

	return {
		programAddress: args.programId,
		accounts: [
			readonly(run),
			writable(await findEntryAddress(args.programId, run, args.player)),
			readonlySigner(args.player),
		],
		data: withDiscriminator(IX.updateSquad, bytes32.encode(args.commitment)),
	};
};

export const settleRunInstruction = async (args: {
	programId: Address;
	admin: Address;
	treasury: Address;
	runId: string;
	resultHash: Uint8Array;
	/** Winners' wallets and their prizes in lamports. */
	prizes: { player: Address; lamports: bigint }[];
}): Promise<Ix> => {
	const run = await findRunAddress(args.programId, args.runId);

	const body = getStructEncoder([
		["resultHash", bytes32],
		["prizes", getArrayEncoder(getU64Encoder())],
	]).encode({
		resultHash: args.resultHash,
		prizes: args.prizes.map(({ lamports }) => lamports),
	});

	const entries = await Promise.all(
		args.prizes.map(({ player }) =>
			findEntryAddress(args.programId, run, player),
		),
	);

	return {
		programAddress: args.programId,
		accounts: [
			readonly(await findConfigAddress(args.programId)),
			writable(run),
			readonlySigner(args.admin),
			writable(args.treasury),
			...entries.map(writable),
		],
		data: withDiscriminator(IX.settleRun, body),
	};
};

/** Pays a winner. Anyone may send it; the lamports only go to the player. */
export const claimPrizeInstruction = async (args: {
	programId: Address;
	runId: string;
	player: Address;
}): Promise<Ix> => {
	const run = await findRunAddress(args.programId, args.runId);

	return {
		programAddress: args.programId,
		accounts: [
			writable(run),
			writable(await findEntryAddress(args.programId, run, args.player)),
			writable(args.player),
		],
		data: withDiscriminator(IX.claimPrize),
	};
};

export const cancelRunInstruction = async (args: {
	programId: Address;
	runId: string;
	authority: Address;
}): Promise<Ix> => ({
	programAddress: args.programId,
	accounts: [
		readonly(await findConfigAddress(args.programId)),
		writable(await findRunAddress(args.programId, args.runId)),
		readonlySigner(args.authority),
	],
	data: withDiscriminator(IX.cancelRun),
});

/** Returns a player's fee from a cancelled Run. Anyone may send it. */
export const refundInstruction = async (args: {
	programId: Address;
	runId: string;
	player: Address;
}): Promise<Ix> => {
	const run = await findRunAddress(args.programId, args.runId);

	return {
		programAddress: args.programId,
		accounts: [
			writable(run),
			writable(await findEntryAddress(args.programId, run, args.player)),
			writable(args.player),
		],
		data: withDiscriminator(IX.refund),
	};
};

// --- Account decoding -----------------------------------------------------------

const hasDiscriminator = (
	data: ReadonlyUint8Array,
	discriminator: readonly number[],
) => discriminator.every((byte, index) => data[index] === byte);

const configDecoder = getStructDecoder([
	["admin", getAddressDecoder()],
	["treasury", getAddressDecoder()],
	["feeBps", getU16Decoder()],
	["bump", getU8Decoder()],
]);

const fixedBytes = (size: number) => fixDecoderSize(getBytesDecoder(), size);

const RUN_STATUSES = ["OPEN", "SETTLED", "CANCELLED"] as const;
export type TOnchainRunStatus = (typeof RUN_STATUSES)[number];

const runDecoder = getStructDecoder([
	["runId", fixedBytes(16)],
	["boardHash", fixedBytes(32)],
	["startsAt", getI64Decoder()],
	["endsAt", getI64Decoder()],
	["entryFee", getU64Decoder()],
	["maxPlayers", getU32Decoder()],
	["playerCount", getU32Decoder()],
	["pool", getU64Decoder()],
	["paidOut", getU64Decoder()],
	["prizesTotal", getU64Decoder()],
	["feeBps", getU16Decoder()],
	["status", getU8Decoder()],
	["resultHash", fixedBytes(32)],
	["settledAt", getI64Decoder()],
	["bump", getU8Decoder()],
]);

const entryDecoder = getStructDecoder([
	["run", getAddressDecoder()],
	["player", getAddressDecoder()],
	["commitment", fixedBytes(32)],
	["prize", getU64Decoder()],
	["claimed", getBooleanDecoder()],
	["sealedAt", getI64Decoder()],
	["bump", getU8Decoder()],
]);

export const decodeConfig = (data: ReadonlyUint8Array) => {
	if (!hasDiscriminator(data, ACCOUNT.Config)) {
		throw new Error("Not a Config account");
	}
	return configDecoder.decode(data, 8);
};

export const decodeRun = (data: ReadonlyUint8Array) => {
	if (!hasDiscriminator(data, ACCOUNT.Run))
		throw new Error("Not a Run account");

	const run = runDecoder.decode(data, 8);

	return {
		...run,
		status: RUN_STATUSES[run.status] ?? ("OPEN" as TOnchainRunStatus),
	};
};

export type TOnchainRun = ReturnType<typeof decodeRun>;

export const decodeEntry = (data: ReadonlyUint8Array) => {
	if (!hasDiscriminator(data, ACCOUNT.Entry)) {
		throw new Error("Not an Entry account");
	}
	return entryDecoder.decode(data, 8);
};

export type TOnchainEntry = ReturnType<typeof decodeEntry>;
