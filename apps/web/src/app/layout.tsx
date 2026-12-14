import "~/styles/globals.css";

import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Navbar } from "~/app/_components/Header/Header";
import { TRPCReactProvider } from "~/trpc/react";
import { HydrateClient } from "../trpc/server";
import ProviderWrapper from "./_providers/ProviderWrapper";

export const metadata: Metadata = {
	title: "trade.run: fantasy league for small Solana tokens",
	description:
		"Draft five small Solana tokens under a heat budget, name a Captain and a Short, and outscore the room in a 30-minute live Run. Points only, no real money at stake. Data by CoinGecko API.",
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
