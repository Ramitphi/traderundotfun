"use client";

import { useEffect } from "react";
import { useSolanaTokens } from "~/app/_hooks/useSolanaTokens";

const tokens = [
  {
    name: "Solana",
    symbol: "SOL",
    price: "$185.42",
    change: 5.24,
    marketCap: "$86.2B",
  },
  {
    name: "Jupiter",
    symbol: "JUP",
    price: "$0.82",
    change: 8.42,
    marketCap: "$2.1B",
  },
  {
    name: "Bonk",
    symbol: "BONK",
    price: "$0.000024",
    change: -2.31,
    marketCap: "$1.8B",
  },
  {
    name: "Raydium",
    symbol: "RAY",
    price: "$4.32",
    change: 12.45,
    marketCap: "$1.2B",
  },
  {
    name: "Pyth Network",
    symbol: "PYTH",
    price: "$0.42",
    change: -1.82,
    marketCap: "$1.5B",
  },
];

const contests = [
  { name: "Solana Daily Clash", duration: "24 Hours", players: 128 },
  { name: "Memecoin Madness", duration: "6 Hours", players: 84 },
  { name: "Weekend Showdown", duration: "48 Hours", players: 256 },
];

export default function Home() {
  const { data } = useSolanaTokens();

  useEffect(() => {
    console.log({ data });
  }, [data]);

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <header className="border-b border-zinc-800">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-black tracking-tight">
            COIN<span className="text-lime-400">CLASH</span>
          </h1>

          <div className="hidden gap-8 text-sm text-zinc-400 md:flex">
            <a href="#contests">Contests</a>
            <a href="#markets">Markets</a>
            <span>Leaderboard</span>
          </div>

          <span className="rounded-full border border-zinc-700 px-4 py-2 text-xs text-zinc-400">
            Demo Mode
          </span>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl space-y-12 px-6 py-10">
        <section className="rounded-3xl border border-zinc-800 bg-linear-to-br from-lime-950/40 to-zinc-900 p-8 md:p-14">
          <span className="text-xs font-bold uppercase tracking-widest text-lime-400">
            Fantasy Crypto on Solana
          </span>

          <h2 className="mt-5 text-5xl font-black tracking-tight md:text-7xl">
            Pick. Compete.
            <span className="block text-lime-400">Conquer.</span>
          </h2>

          <p className="mt-5 max-w-lg text-zinc-400">
            Build your fantasy crypto portfolio, compete with other players, and
            climb the leaderboard without risking real money.
          </p>

          <a
            href="#contests"
            className="mt-8 inline-block rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
          >
            Explore Contests
          </a>
        </section>

        <section id="contests">
          <h2 className="mb-5 text-2xl font-bold">Featured Contests</h2>

          <div className="grid gap-4 md:grid-cols-3">
            {contests.map((contest) => (
              <div
                key={contest.name}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs text-lime-400">
                  Upcoming
                </span>

                <h3 className="mt-5 text-xl font-semibold">{contest.name}</h3>

                <div className="mt-5 flex justify-between text-sm text-zinc-400">
                  <span>Duration</span>
                  <span>{contest.duration}</span>
                </div>

                <div className="mt-3 flex justify-between text-sm text-zinc-400">
                  <span>Players</span>
                  <span>{contest.players}</span>
                </div>

                <button
                  disabled
                  className="mt-6 w-full rounded-lg border border-zinc-700 py-3 text-sm font-semibold text-zinc-500"
                  type="button"
                >
                  Coming Soon
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="markets">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Solana Markets</h2>
            <span className="text-xs text-zinc-500">Mock Data</span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 text-zinc-500">
                <tr>
                  <th className="p-5">Token</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">24h Change</th>
                  <th className="p-5">Market Cap</th>
                </tr>
              </thead>

              <tbody>
                {tokens.map((token) => (
                  <tr
                    key={token.symbol}
                    className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/50"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-zinc-800 font-bold text-lime-400">
                          {token.symbol.slice(0, 1)}
                        </div>
                        <div>
                          <p className="font-semibold">{token.name}</p>
                          <p className="text-xs text-zinc-500">
                            {token.symbol}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-5 font-medium">{token.price}</td>

                    <td
                      className={`p-5 ${
                        token.change >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {token.change > 0 ? "+" : ""}
                      {token.change}%
                    </td>

                    <td className="p-5 text-zinc-400">{token.marketCap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="flex flex-wrap justify-between gap-4 border-t border-zinc-800 py-6 text-xs text-zinc-500">
          <span>© 2026 CoinClash</span>
          <span>Built for Solana · CoinGecko integration coming soon</span>
        </footer>
      </div>
    </div>
  );
}
