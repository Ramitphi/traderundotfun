/**
 * The hashes traderun.fun records on Solana (the "trade.run … v1" labels below are fixed: changing them would break checking past Runs), and the prize split.
 *
 * Every hash is sha256 over a plain text "preimage" whose format is fixed here,
 * so anyone holding the same data can rebuild the text and check the hash.
 */

export const toHex = (bytes: Uint8Array) =>
	Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

export const fromHex = (hex: string) => {
	if (!/^([0-9a-f]{2})*$/i.test(hex)) throw new Error("Not hex");
	return Uint8Array.from(hex.match(/../g) ?? [], (pair) =>
		Number.parseInt(pair, 16),
	);
};

export const sha256 = async (text: string) =>
	new Uint8Array(
		await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)),
	);

/** 32 random bytes as hex: the secret that keeps a sealed squad hidden until the bell. */
export const randomSalt = () =>
	toHex(crypto.getRandomValues(new Uint8Array(32)));

export interface ISealedPick {
	runTokenId: string;
	role: string;
}

/**
 * The text a squad commitment hashes. Picks keep their draft order (slot), and
 * the Run and wallet are included so a commitment cannot be reused elsewhere.
 */
export const squadPreimage = (args: {
	runId: string;
	player: string;
	picks: readonly ISealedPick[];
	salt: string;
}) =>
	[
		"trade.run squad v1",
		`run:${args.runId}`,
		`player:${args.player}`,
		...args.picks.map(
			(pick, slot) => `pick:${slot}:${pick.runTokenId}:${pick.role}`,
		),
		`salt:${args.salt}`,
	].join("\n");

export const squadCommitment = (args: Parameters<typeof squadPreimage>[0]) =>
	sha256(squadPreimage(args));

export interface IBoardHashToken {
	id: string;
	tokenAddress: string;
	poolAddress: string;
	symbol: string;
	heat: number;
	priceUsd: number;
}

/** The text a board hash covers: the Run's schedule and every token on the board with its heat and bell-time price. */
export const boardPreimage = (args: {
	runId: string;
	format: string;
	startsAt: Date;
	endsAt: Date;
	heatBudget: number;
	tokens: readonly IBoardHashToken[];
}) =>
	[
		"trade.run board v1",
		`run:${args.runId}`,
		`format:${args.format}`,
		`starts:${args.startsAt.toISOString()}`,
		`ends:${args.endsAt.toISOString()}`,
		`heatBudget:${args.heatBudget}`,
		...[...args.tokens]
			.sort((a, b) => a.tokenAddress.localeCompare(b.tokenAddress))
			.map(
				(token) =>
					`token:${token.id}:${token.tokenAddress}:${token.poolAddress}:${token.symbol}:${token.heat}:${token.priceUsd}`,
			),
	].join("\n");

export interface IResultHashEntry {
	entryId: string;
	/** The player's wallet, or "bot" for a house bot. */
	wallet: string;
	rank: number;
	score: number;
	/** Lamports this entry wins; 0 for none. */
	prize: bigint;
}

/** The text a result hash covers: every squad's final rank, score and prize. */
export const resultPreimage = (args: {
	runId: string;
	entries: readonly IResultHashEntry[];
}) =>
	[
		"trade.run result v1",
		`run:${args.runId}`,
		...[...args.entries]
			.sort((a, b) => a.rank - b.rank || a.entryId.localeCompare(b.entryId))
			.map(
				(entry) =>
					`entry:${entry.rank}:${entry.entryId}:${entry.wallet}:${entry.score.toFixed(4)}:${entry.prize}`,
			),
	].join("\n");

/**
 * Splits a staked pool. The house keeps feeBps (20%); the rest goes to the
 * winners: all of it with two players, otherwise 50/30/20 to the top three.
 * Rounding dust goes to the treasury, so prizes never exceed what the program allows.
 *
 * `ranked` is the human players in finishing order.
 */
export const splitPrizes = <T>(
	pool: bigint,
	feeBps: number,
	ranked: readonly T[],
	/** A Sprint never cancels: a lone payer gets the whole 80% back. */
	{ soloTakesAll = false }: { soloTakesAll?: boolean } = {},
): { player: T; lamports: bigint }[] => {
	if (pool <= 0n || ranked.length === 0) return [];

	const fee = (pool * BigInt(feeBps)) / 10_000n;
	const prizePool = pool - fee;

	if (ranked.length === 1) {
		return soloTakesAll
			? [{ player: ranked[0] as T, lamports: prizePool }]
			: [];
	}

	const shares = ranked.length === 2 ? [100n] : [50n, 30n, 20n];

	return shares
		.slice(0, ranked.length)
		.map((share, index) => ({
			player: ranked[index] as T,
			lamports: (prizePool * share) / 100n,
		}))
		.filter(({ lamports }) => lamports > 0n);
};
