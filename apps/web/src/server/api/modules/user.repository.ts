import { db } from "~/server/db";

export const upsertUser = async ({
	privyId,
	walletAddress,
	email,
}: {
	privyId: string;
	walletAddress: string;
	email?: string;
}) => {
	const user = await db.user.upsert({
		where: {
			privyId,
		},
		create: {
			privyId,
			walletAddress,
			email,
		},
		update: {
			email,
			walletAddress,
		},
	});

	return user;
};
