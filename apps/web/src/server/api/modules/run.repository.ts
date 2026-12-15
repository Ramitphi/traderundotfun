import type { TRunPaymentQuote } from "@coinclash/packages";
import { Prisma } from "../../../../generated/prisma";
import { db } from "../../db";

export const getRunForPayment = async ({ runId }: { runId: string }) => {
	const run = await db.run.findUnique({
		select: {
			id: true,
			format: true,
			startsAt: true,
			entryFeeUsd: true,
			heatBudget: true,
			maxPlayers: true,
			entries: {
				select: {
					userId: true,
					isBot: true,
				},
			},
			tokens: {
				select: {
					id: true,
					heat: true,
				},
			},
		},
		where: { id: runId },
	});

	if (!run) {
		throw new Error("Run not found");
	}

	return run;
};

export const getRunPaymentBySignature = async (signature: string) => {
	return (await db.runPayment.findUnique({ where: { signature } })) ?? null;
};

export const createRunEntryWithPayment = async ({
	quote,
	base58Sign,
	transactionTime,
}: {
	quote: TRunPaymentQuote;
	base58Sign: string;
	transactionTime: number;
}) => {
	return db.$transaction(
		async (tx) => {
			const run = await tx.run.findUnique({
				where: { id: quote.runId },
				include: {
					entries: {
						select: {
							userId: true,
							isBot: true,
						},
					},
				},
			});

			if (!run) {
				throw new Error("Run not found");
			}

			if (Date.now() >= run.startsAt.getTime()) {
				throw new Error("Drafting has closed");
			}

			if (Number(run.entryFeeUsd) !== quote.feeUsd) {
				throw new Error("Entry fee mismatch");
			}

			const hasJoined = run.entries.some(
				({ userId }) => userId === quote.userId,
			);

			if (hasJoined) {
				throw new Error("You have already joined this run");
			}

			const humanPlayers = run.entries.filter(({ isBot }) => !isBot).length;

			if (humanPlayers >= run.maxPlayers) {
				throw new Error("This run is full");
			}

			const user = await tx.user.findUnique({
				where: { id: quote.userId },
				select: {
					userName: true,
					walletAddress: true,
				},
			});

			if (!user) {
				throw new Error("User not found");
			}

			if (user.walletAddress !== quote.walletAddress) {
				throw new Error("Wallet address mismatch");
			}

			const displayName =
				user.userName ??
				`${user.walletAddress.slice(0, 4)}…${user.walletAddress.slice(-4)}`;

			const entry = await tx.runEntry.create({
				data: {
					runId: quote.runId,
					userId: quote.userId,
					displayName,
					picks: {
						create: quote.picks.map((pick, slot) => ({
							runTokenId: pick.runTokenId,
							role: pick.role,
							slot,
						})),
					},
				},
			});

			await tx.runPayment.create({
				data: {
					runId: quote.runId,
					userId: quote.userId,
					runEntryId: entry.id,
					amountUsd: quote.feeUsd,
					lamports: BigInt(quote.lamports),
					signature: base58Sign,
					status: "CONFIRMED",
					confirmationTimeStamp: new Date(transactionTime),
				},
			});

			return entry.id;
		},
		{
			isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
		},
	);
};

export const getRunTotalCollection = async (runId: string) => {
	const result = await db.runPayment.aggregate({
		where: {
			runId,
			status: "CONFIRMED",
			runEntryId: {
				not: null,
			},
		},
		_sum: {
			lamports: true,
		},
		_count: {
			_all: true,
		},
	});

	return {
		totalLamports: result._sum.lamports ?? 0n,
		paidPlayers: result._count._all,
	};
};
