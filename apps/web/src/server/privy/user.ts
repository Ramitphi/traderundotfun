import { privy } from "./client";

export const getPrivyUser = async (privyId: string) => {
	const userProfile = await privy.users()._get(privyId);
	return userProfile;
};

export const getPrivySolanaWallet = async (privyId: string) => {
	const linked_accounts = (await getPrivyUser(privyId)).linked_accounts;

	const solanaWallet = linked_accounts.find((account) => {
		return account.type === "wallet" && account.chain_type === "solana";
	});

	if (!solanaWallet) {
		throw new Error("Solana wallet not found");
	}

	return solanaWallet?.address;
};
