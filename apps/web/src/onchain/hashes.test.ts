import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import {
	boardPreimage,
	fromHex,
	randomSalt,
	resultPreimage,
	splitPrizes,
	squadCommitment,
	squadPreimage,
	toHex,
} from "./hashes";
import {
	ACCOUNT_DISCRIMINATORS,
	INSTRUCTION_DISCRIMINATORS,
	uuidToBytes,
} from "./program";

const anchorPrefix = (text: string) => [
	...createHash("sha256").update(text).digest().subarray(0, 8),
];

describe("discriminators match the program", () => {
	test("instructions", () => {
		const names: Record<keyof typeof INSTRUCTION_DISCRIMINATORS, string> = {
			initialize: "initialize",
			updateConfig: "update_config",
			createRun: "create_run",
			joinRun: "join_run",
			updateSquad: "update_squad",
			settleRun: "settle_run",
			claimPrize: "claim_prize",
			cancelRun: "cancel_run",
			refund: "refund",
		};
		for (const [key, name] of Object.entries(names)) {
			expect(
				INSTRUCTION_DISCRIMINATORS[
					key as keyof typeof INSTRUCTION_DISCRIMINATORS
				],
			).toEqual(anchorPrefix(`global:${name}`) as never);
		}
	});

	test("accounts", () => {
		for (const [name, bytes] of Object.entries(ACCOUNT_DISCRIMINATORS)) {
			expect(bytes).toEqual(anchorPrefix(`account:${name}`) as never);
		}
	});
});

describe("squad commitment", () => {
	const picks = [
		{ runTokenId: "t1", role: "CAPTAIN" },
		{ runTokenId: "t2", role: "SHORT" },
	];

	test("is sha256 of the preimage and anyone can recompute it", async () => {
		const args = { runId: "r", player: "w", picks, salt: "00ff" };
		const commitment = await squadCommitment(args);
		expect(toHex(commitment)).toBe(
			createHash("sha256").update(squadPreimage(args)).digest("hex"),
		);
	});

	test("changes with the salt, the roles, the order and the wallet", async () => {
		const base = { runId: "r", player: "w", picks, salt: "00" };
		const hex = async (args: typeof base) => toHex(await squadCommitment(args));
		const reference = await hex(base);

		expect(await hex({ ...base, salt: "01" })).not.toBe(reference);
		expect(await hex({ ...base, player: "x" })).not.toBe(reference);
		expect(await hex({ ...base, picks: [...picks].reverse() })).not.toBe(
			reference,
		);
		expect(
			await hex({
				...base,
				picks: [
					{ runTokenId: "t1", role: "SHORT" },
					{ runTokenId: "t2", role: "CAPTAIN" },
				],
			}),
		).not.toBe(reference);
	});

	test("salts are 32 random bytes", () => {
		const salt = randomSalt();
		expect(fromHex(salt)).toHaveLength(32);
		expect(randomSalt()).not.toBe(salt);
	});
});

describe("board and result preimages", () => {
	test("board ignores token order", () => {
		const token = (id: string) => ({
			id,
			tokenAddress: `addr-${id}`,
			poolAddress: "p",
			symbol: id,
			heat: 10,
			priceUsd: 0.5,
		});
		const args = {
			runId: "r",
			format: "DUEL",
			startsAt: new Date(0),
			endsAt: new Date(1000),
			heatBudget: 100,
		};
		expect(boardPreimage({ ...args, tokens: [token("a"), token("b")] })).toBe(
			boardPreimage({ ...args, tokens: [token("b"), token("a")] }),
		);
	});

	test("result lists entries by rank", () => {
		const text = resultPreimage({
			runId: "r",
			entries: [
				{ entryId: "y", wallet: "bot", rank: 2, score: 1.5, prize: 0n },
				{ entryId: "x", wallet: "w", rank: 1, score: 10, prize: 5n },
			],
		});
		expect(text.split("\n").slice(2)).toEqual([
			"entry:1:x:w:10.0000:5",
			"entry:2:y:bot:1.5000:0",
		]);
	});
});

describe("prize split", () => {
	test("two players: the winner takes the 80%", () => {
		expect(splitPrizes(200n, 2000, ["a", "b"])).toEqual([
			{ player: "a", lamports: 160n },
		]);
	});

	test("three or more: 50/30/20 of the 80%", () => {
		expect(splitPrizes(1000n, 2000, ["a", "b", "c", "d"])).toEqual([
			{ player: "a", lamports: 400n },
			{ player: "b", lamports: 240n },
			{ player: "c", lamports: 160n },
		]);
	});

	test("never more than the pool minus the fee, even with rounding", () => {
		for (const pool of [1n, 7n, 99n, 1001n, 123_456_789n]) {
			const total = splitPrizes(pool, 2000, ["a", "b", "c"]).reduce(
				(sum, { lamports }) => sum + lamports,
				0n,
			);
			expect(total <= pool - (pool * 2000n) / 10_000n).toBe(true);
		}
	});

	test("one player wins nothing (the Run is cancelled instead)", () => {
		expect(splitPrizes(100n, 2000, ["a"])).toEqual([]);
	});

	test("a Sprint's lone payer gets the whole 80% back, exactly", () => {
		expect(
			splitPrizes(10_000_000n, 2000, ["a"], { soloTakesAll: true }),
		).toEqual([{ player: "a", lamports: 8_000_000n }]);
		// The program requires pool minus fee exactly, including rounding.
		const pool = 10_000_003n;
		const [only] = splitPrizes(pool, 2000, ["a"], { soloTakesAll: true });
		expect(only?.lamports).toBe(pool - (pool * 2000n) / 10_000n);
		expect(splitPrizes(0n, 2000, [], { soloTakesAll: true })).toEqual([]);
	});
});

test("uuidToBytes", () => {
	expect(toHex(uuidToBytes("0f1e2d3c-4b5a-6978-8796-a5b4c3d2e1f0"))).toBe(
		"0f1e2d3c4b5a69788796a5b4c3d2e1f0",
	);
	expect(() => uuidToBytes("nope")).toThrow();
});
