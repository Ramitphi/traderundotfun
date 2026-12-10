import { usePrivy } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth/solana";

export const useTradeWallet = () => {
	const { authenticated, ready, login, logout, user, connectWallet } =
		usePrivy();

	const { wallets, ready: walletReady } = useWallets();

	const wallet = authenticated ? (wallets[0] ?? null) : null;

	const address = wallet?.address ?? null;

	const connect = () => (authenticated ? connectWallet() : login());

	const isConnected = authenticated && Boolean(wallet);

	return {
		address,
		ready: ready && walletReady,
		authenticated,
		logout,
		login,
		user,
		wallet,
		connect,
		isConnected,
	};
};
