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

							<footer className="border-t border-zinc-800 bg-[#09090b] px-6 py-4 text-center text-xs text-zinc-500">
								Data by{" "}
								<a
									className="font-medium text-zinc-300 hover:text-lime-400"
									href="https://www.coingecko.com/en/api"
									rel="noreferrer"
									target="_blank"
								>
									CoinGecko API
								</a>
							</footer>
						</ProviderWrapper>
					</HydrateClient>
				</TRPCReactProvider>
			</body>
		</html>
	);
}
