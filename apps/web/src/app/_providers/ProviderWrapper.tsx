"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { toSolanaWalletConnectors } from "@privy-io/react-auth/solana";
import { createSolanaRpc, createSolanaRpcSubscriptions } from "@solana/kit";
import { env } from "~/env";
import {
	SOLANA_DEVNET_RPC_URL,
	SOLANA_DEVNET_WSS_URL,
} from "~/onchain/network";
import { UserSync } from "../_components/UserSync";

interface Props {
	children: React.ReactNode;
}

const ProviderWrapper: React.FC<Props> = ({ children }) => {
	return (
		<PrivyProvider
			appId={env.NEXT_PUBLIC_PRIVY_APP_ID}
			config={{
				solana: {
					rpcs: {
						"solana:devnet": {
							rpc: createSolanaRpc(SOLANA_DEVNET_RPC_URL),
							rpcSubscriptions: createSolanaRpcSubscriptions(
								SOLANA_DEVNET_WSS_URL,
							),
						},
					},
				},

				embeddedWallets: {
					solana: { createOnLogin: "users-without-wallets" },
				},

				appearance: {
					walletChainType: "solana-only",
					walletList: ["phantom", "solflare", "detected_solana_wallets"],
				},

				externalWallets: {
					solana: {
						connectors: toSolanaWalletConnectors(),
					},
				},
			}}
		>
			<UserSync />
			{children}
		</PrivyProvider>
	);
};

export default ProviderWrapper;
