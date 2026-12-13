import type { TPaymentQuote } from "@coinclash/packages";
import { db } from "../../db";

export const createTeamWithTransaction = async ({
	base58Sign,
	quote,
	transactionTime,
}: {
	quote: TPaymentQuote;
	base58Sign: string;
	transactionTime: number;
}) => {
	const result = await db.$transaction(async ({ team, transaction }) => {
		const createdTeam = await team.create({
			data: {
				format: quote.format,
				userId: quote.userId,
				name: quote.teamName,
				coinGeckoIds: quote.picks.map(({ tokenId }) => tokenId),
				picks: {
					create: quote.picks.map(({ tokenId, role }) => ({
						coinGeckoId: tokenId,
						role,
					})),
				},
			},
		});

		await transaction.create({
			data: {
				userId: quote.userId,
				teamId: createdTeam.id,
				lamports: BigInt(quote.lamports),
				status: "CONFIRMED",
				signature: base58Sign,
				confirmationTimeStamp: new Date(transactionTime),
			},
		});

		return createdTeam.id;
	});

	return result;
};

export const getTeamsByUserId = async (userId: string) => {
	const teams = await db.team.findMany({
		select: {
			coinGeckoIds: true,
			name: true,
			format: true,
			id: true,
			createdAt: true,
			picks: {
				select: {
					coinGeckoId: true,
					role: true,
				},
			},
			transaction: {
				select: {
					status: true,
				},
			},
		},

		where: {
			userId,
		},
		orderBy: {
			createdAt: "desc",
		},
	});

	return teams;
};
