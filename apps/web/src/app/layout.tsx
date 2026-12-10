import "~/styles/globals.css";

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Navbar } from "~/app/_components/Header/Header";
import { TRPCReactProvider } from "~/trpc/react";
import { HydrateClient } from "../trpc/server";
import ProviderWrapper from "./_providers/ProviderWrapper";

export const metadata: Metadata = {
	title: "Traderun",
	description:
		"Trade-Run is a fantasy crypto gaming platform built on Solana, powered by CoinGecko market data. Build virtual token portfolios, compete in time-based contests, and climb the leaderboard without risking real money.",
	icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist-sans",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${geist.variable}`} lang="en">
			<body>
				<TRPCReactProvider>
					<HydrateClient>
						<ProviderWrapper>
							<main className="min-h-screen bg-[#09090b] text-white">
								<Navbar />
								{children}
							</main>
						</ProviderWrapper>
					</HydrateClient>
				</TRPCReactProvider>
			</body>
		</html>
	);
}
