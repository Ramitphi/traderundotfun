/**
 * traderun.fun runs on Solana devnet only, so the network is fixed here rather than
 * configured. The browser (Privy) and the server both use these.
 */
export const SOLANA_DEVNET_RPC_URL = "https://api.devnet.solana.com";
export const SOLANA_DEVNET_WSS_URL = "wss://api.devnet.solana.com";

/**
 * The RPC the server talks to: devnet, unless SOLANA_TEST_RPC_URL points the
 * end-to-end tests at a local validator. Not for production use.
 */
export const serverRpcUrl = () =>
	process.env.SOLANA_TEST_RPC_URL || SOLANA_DEVNET_RPC_URL;

export const serverWssUrl = () =>
	process.env.SOLANA_TEST_RPC_URL
		? process.env.SOLANA_TEST_RPC_URL.replace(/^http/, "ws")
		: SOLANA_DEVNET_WSS_URL;
