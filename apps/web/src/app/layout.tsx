import "~/styles/globals.css";

import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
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

const plexSans = IBM_Plex_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-plex-mono",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${plexSans.variable} ${plexMono.variable}`} lang="en">
			<body>
				<TRPCReactProvider>
					<HydrateClient>
						<ProviderWrapper>
							<main className="bg-page min-h-screen text-white">
								<Navbar />
								{children}
							</main>

							<footer className="border-line bg-page text-mute flex flex-wrap justify-between gap-x-6 gap-y-1 border-t px-4 py-3 font-mono text-[11px]">
								<span>
									Data by{" "}
									<a
										className="text-ink hover:text-accent font-semibold"
										href="https://www.coingecko.com/en/api"
										rel="noreferrer"
										target="_blank"
									>
										CoinGecko API
									</a>
								</span>

								<span>
									Every token is scored against the board average, so you win by
									picking better.
								</span>
							</footer>
						</ProviderWrapper>
					</HydrateClient>
				</TRPCReactProvider>
			</body>
		</html>
	);
}
