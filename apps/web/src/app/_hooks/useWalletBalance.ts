import { api } from "~/trpc/react";
import { useTradeWallet } from "./useTradeWallet";

export const useWalletBalance = () => {
	const { address, authenticated } = useTradeWallet();

	return api.wallet.getBalance.useQuery(
		{
			walletAddress: address ?? "",
		},
		{
			refetchInterval: 10_000,
			enabled: Boolean(address && authenticated),
		},
	);
};
