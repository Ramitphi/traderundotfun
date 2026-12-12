import { db } from "../../db";
import { getPrivyUser } from "../../privy/user";
import { upsertUser } from "../modules/user.repository";

export const syncUser = async ({ privyId }: { privyId: string }) => {
	const { id, linked_accounts } = await getPrivyUser(privyId);

	const walletAddress = linked_accounts.find(
		(acc) => acc.type === "wallet" && acc.chain_type === "solana",
	)?.address;

	if (!walletAddress) {
		throw new Error("Wallet Address not found");
	}

	const email = linked_accounts.find((acc) => acc.type === "email")?.address;

	return await upsertUser({
		privyId: id,
		walletAddress,
		email,
	});
};

export const getUserByPrivyId = async (privyId: string) => {
	const user = await db.user.findUnique({
		where: {
			privyId,
		},
	});

	return user ?? null;
};
