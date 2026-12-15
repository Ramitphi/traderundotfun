import {
	type TPaymentQuote,
	type TRunPaymentQuote,
	type TRunPickInput,
	type TTeamFormat,
	type TTeamPick,
	validateLineup,
	validateSquad,
} from "@coinclash/packages";
import z from "zod";
import { env } from "~/env";
import { Prisma } from "../../../../generated/prisma";
import { getTransactionDetails } from "../../solana/transaction";
import { signPaymentQuote, verifyPaymentQuote } from "../lib/lib";
import {
	createRunEntryWithPayment,
	getRunForPayment,
	getRunPaymentBySignature,
} from "../modules/run.repository";
import { createTeamWithTransaction } from "../modules/team.repository";
import { fetchTokensByIds } from "../modules/token.repository";
import { getTransactionBySignature } from "../modules/transaction.repository";
import { calculateSolFee, calculateTeamCreationFee } from "./token.service";

export const transferInstructionSchema = z.object({
	source: z.string(),
	destination: z.string(),
	lamports: z.bigint().positive(),
});

export class InvalidLineupError extends Error {}

export const generateTeamCreationQuote = async ({
	format,
	teamName,
	picks,
	userId,
	walletAddress,
}: {
	format: TTeamFormat;
	userId: string;
	walletAddress: string;
	picks: TTeamPick[];
	teamName: string;
}) => {
	const lineupError = validateLineup(format, picks);

	if (lineupError) {
		throw new InvalidLineupError(lineupError);
	}

	const tokenIds = picks.map(({ tokenId }) => tokenId);

	const knownTokens = await fetchTokensByIds(tokenIds);

	const knownIds = new Set(knownTokens.map(({ id }) => id));

	const unknownId = tokenIds.find((id) => !knownIds.has(id));

	if (unknownId) {
		throw new InvalidLineupError(`Unknown token: ${unknownId}`);
	}

	const { lamports } = await calculateTeamCreationFee();

	const now = Date.now();

	const quoteId = crypto.randomUUID();

	const quote: TPaymentQuote = {
		teamName,
		picks,
		userId,
		walletAddress,
		quoteId,
		lamports,
		treasuryAddress: env.TREASURY_WALLET_ADDRESS,
		issuedAt: now,
		expiresAt: now + 5 * 60 * 1000,
		format,
	};

	const signature = signPaymentQuote(quote);

	return { signature, quote };
};

export const verifyTeamPayment = async ({
	base58Sign,
	quote,
	signature,
	userId,
}: {
	userId: string;
	quote: TPaymentQuote;
	signature: string;
	base58Sign: string;
}) => {
	const isVerified = verifyPaymentQuote(quote, signature);

	if (!isVerified) {
		throw new Error("Invalid or expired payment quote");
	}

	if (userId !== quote.userId) {
		throw new Error("User mismatch");
	}

	const transaction = await getTransactionDetails(base58Sign);

	if (!transaction) {
		throw new Error("Transaction not found");
	}

	if (!transaction.meta || transaction.meta.err !== null) {
		throw new Error("Transaction failed or metadata unavailable");
	}

	const transferInstruction = transaction.transaction.message.instructions.find(
		(tx) =>
			"parsed" in tx &&
			tx.program === "system" &&
			tx.parsed.type === "transfer",
	);

	if (!transferInstruction || !("parsed" in transferInstruction)) {
		throw new Error("Transfer instruction not found");
	}

	const { source, destination, lamports } = transferInstructionSchema.parse(
		transferInstruction.parsed.info,
	);

	if (source !== quote.walletAddress) {
		throw new Error("Invalid sender address");
	}

	if (
		destination !== quote.treasuryAddress ||
		destination !== env.TREASURY_WALLET_ADDRESS
	) {
		throw new Error("Invalid treasury address");
	}

	if (lamports !== BigInt(quote.lamports)) {
		throw new Error("Invalid payment amount");
	}

	const memoInstruction = transaction.transaction.message.instructions.find(
		(tx) => "parsed" in tx && tx.program === "spl-memo",
	);

	if (!memoInstruction || !("parsed" in memoInstruction)) {
		throw new Error("Transfer Memo instruction not found");
	}

	const memo = z.string().parse(memoInstruction.parsed);

	if (memo !== quote.quoteId) {
		throw new Error("Invalid payment memo");
	}

	if (transaction.blockTime === null) {
		throw new Error("Transaction timestamp not found");
	}

	const transactionTime = Number(transaction.blockTime) * 1000;

	if (
		transactionTime < Math.floor(quote.issuedAt / 1000) * 1000 ||
		transactionTime >= quote.expiresAt
	) {
		throw new Error("Transaction outside quote validity period");
	}

	const dbtxns = await getTransactionBySignature(base58Sign);

	if (dbtxns) {
		if (dbtxns.userId === userId && dbtxns.status === "CONFIRMED") {
			return dbtxns.teamId;
		} else {
			throw new Error("Invalid existing transaction");
		}
	}

	try {
		const teamId = await createTeamWithTransaction({
			quote,
			base58Sign,
			transactionTime,
		});

		return teamId;
	} catch (error) {
		if (
			error instanceof Prisma.PrismaClientKnownRequestError &&
			error.code === "P2002"
		) {
			const dbTxns = await getTransactionBySignature(base58Sign);

			if (dbTxns) {
				if (dbTxns.userId === userId && dbTxns.status === "CONFIRMED") {
					return dbTxns.teamId;
				} else {
					throw new Error("Invalid existing transaction");
				}
			}
		}

		throw error;
	}
};

export const generateRunEntryQuote = async ({
	picks,
	runId,
	userId,
	walletAddress,
}: {
	runId: string;
	userId: string;
	walletAddress: string;
	picks: TRunPickInput[];
}) => {
	const run = await getRunForPayment({ runId });

	const now = Date.now();

	if (Number(run.entryFeeUsd) <= 0) {
		throw new Error("Invalid fee");
	}

	if (run.format === "PRACTICE") {
		throw new Error("Practice does not require payment");
	}

	if (now >= run.startsAt.getTime()) {
		throw new Error("Drafting has closed");
	}

	const humanPlayers = run.entries.filter(({ isBot }) => !isBot).length;

	if (humanPlayers >= run.maxPlayers) {
		throw new Error("This run is full");
	}

	const tokens = new Map<string, number>(
		run.tokens.map(({ heat, id }) => [id, heat]),
	);

	const hasJoined = run.entries.some((entry) => entry.userId === userId);

	if (hasJoined) {
		throw new Error("You have already joined this run");
	}

	const problem = validateSquad(picks, tokens, run.heatBudget);

	if (problem) {
		throw new Error(problem);
	}

	const { lamports } = await calculateSolFee(Number(run.entryFeeUsd));

	const issuedAt = Date.now();

	const expiresAt = Math.min(issuedAt + 5 * 60 * 1000, run.startsAt.getTime());

	if (issuedAt >= expiresAt) {
		throw new Error("Drafting has closed");
	}

	const quote: TRunPaymentQuote = {
		quoteId: crypto.randomUUID(),
		runId: run.id,
		feeUsd: Number(run.entryFeeUsd),
		lamports,
		treasuryAddress: env.TREASURY_WALLET_ADDRESS,
		picks,
		userId,
		walletAddress,
		issuedAt,
		expiresAt,
		purpose: "RUN_ENTRY",
	};

	const signature = signPaymentQuote(quote);

	return { quote, signature };
};

export const verifyRunPayment = async ({
	base58Sign,
	quote,
	signature,
	userId,
}: {
	userId: string;
	quote: TRunPaymentQuote;
	signature: string;
	base58Sign: string;
}) => {
	const isVerified = verifyPaymentQuote(quote, signature);

	if (!isVerified) {
		throw new Error("Invalid payment quote signature");
	}

	if (quote.purpose !== "RUN_ENTRY") {
		throw new Error("Invalid payment quote purpose");
	}

	if (userId !== quote.userId) {
		throw new Error("User mismatch");
	}

	if (!Number.isSafeInteger(quote.lamports) || quote.lamports <= 0) {
		throw new Error("Invalid quoted payment amount");
	}

	const transaction = await getTransactionDetails(base58Sign);

	if (!transaction) {
		throw new Error("Transaction not found");
	}

	if (!transaction.meta || transaction.meta.err !== null) {
		throw new Error("Transaction failed or metadata unavailable");
	}

	const transferInstruction = transaction.transaction.message.instructions.find(
		(tx) =>
			"parsed" in tx &&
			tx.program === "system" &&
			tx.parsed.type === "transfer",
	);

	if (!transferInstruction || !("parsed" in transferInstruction)) {
		throw new Error("Transfer instruction not found");
	}

	const { source, destination, lamports } = transferInstructionSchema.parse(
		transferInstruction.parsed.info,
	);

	if (source !== quote.walletAddress) {
		throw new Error("Invalid sender address");
	}

	if (
		destination !== quote.treasuryAddress ||
		destination !== env.TREASURY_WALLET_ADDRESS
	) {
		throw new Error("Invalid treasury address");
	}

	if (lamports !== BigInt(quote.lamports)) {
		throw new Error("Invalid payment amount");
	}

	const memoInstruction = transaction.transaction.message.instructions.find(
		(tx) => "parsed" in tx && tx.program === "spl-memo",
	);

	if (!memoInstruction || !("parsed" in memoInstruction)) {
		throw new Error("Transfer Memo instruction not found");
	}

	const memo = z.string().parse(memoInstruction.parsed);

	if (memo !== quote.quoteId) {
		throw new Error("Invalid payment memo");
	}

	if (transaction.blockTime === null) {
		throw new Error("Transaction timestamp not found");
	}

	const transactionTime = Number(transaction.blockTime) * 1000;

	if (
		transactionTime < Math.floor(quote.issuedAt / 1000) * 1000 ||
		transactionTime >= quote.expiresAt
	) {
		throw new Error("Transaction outside quote validity period");
	}

	const dbTxns = await getRunPaymentBySignature(base58Sign);

	if (dbTxns) {
		if (
			dbTxns.userId === userId &&
			dbTxns.runId === quote.runId &&
			dbTxns.status === "CONFIRMED" &&
			dbTxns.runEntryId !== null
		) {
			return dbTxns.runEntryId;
		}

		throw new Error("Invalid existing transaction");
	}

	try {
		const runEntryId = await createRunEntryWithPayment({
			quote,
			base58Sign,
			transactionTime,
		});

		return runEntryId;
	} catch (error) {
		if (
			error instanceof Prisma.PrismaClientKnownRequestError &&
			error.code === "P2002"
		) {
			const dbTxns = await getRunPaymentBySignature(base58Sign);

			if (dbTxns) {
				if (
					dbTxns.userId === userId &&
					dbTxns.runId === quote.runId &&
					dbTxns.status === "CONFIRMED" &&
					dbTxns.runEntryId !== null
				) {
					return dbTxns.runEntryId;
				} else {
					throw new Error("Invalid existing transaction");
				}
			}
		}

		throw error;
	}
};
