import Link from "next/link";

const DUMMY_TEAMS = [
	{
		id: "team-001",
		name: "Solana Warriors",
		format: "MINI",
		createdAt: "13 Dec 2026",
		tokens: [
			{ id: "solana", symbol: "SOL" },
			{ id: "bonk", symbol: "BONK" },
			{ id: "jupiter", symbol: "JUP" },
			{ id: "raydium", symbol: "RAY" },
			{ id: "jito-governance-token", symbol: "JTO" },
		],
	},
	{
		id: "team-002",
		name: "Crypto Titans",
		format: "MINI",
		createdAt: "13 Dec 2026",
		tokens: [
			{ id: "solana", symbol: "SOL" },
			{ id: "dogwifcoin", symbol: "WIF" },
			{ id: "pyth-network", symbol: "PYTH" },
			{ id: "jupiter", symbol: "JUP" },
			{ id: "bonk", symbol: "BONK" },
		],
	},
];

const MyTeamsPage = () => {
	return (
		<main className="mx-auto w-full max-w-7xl p-6">
			<div className="mb-8 flex flex-wrap items-center justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold text-white">My Teams</h1>

					<p className="mt-1 text-sm text-zinc-500">
						Manage your fantasy teams and enter contests.
					</p>
				</div>

				<Link
					className="rounded-lg bg-lime-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
					href="/create-team"
				>
					+ Create Team
				</Link>
			</div>

			<div className="mb-5 flex items-center gap-2">
				<h2 className="text-sm font-medium text-zinc-300">Your Teams</h2>

				<span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
					{DUMMY_TEAMS.length}
				</span>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
				{DUMMY_TEAMS.map((team) => (
					<article
						className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30"
						key={team.id}
					>
						<div className="p-5">
							<div className="flex items-center justify-between gap-3">
								<h3 className="truncate font-semibold text-zinc-100">
									{team.name}
								</h3>

								<span className="rounded-md border border-lime-400/20 bg-lime-400/10 px-2.5 py-1 text-xs font-semibold text-lime-400">
									{team.format}
								</span>
							</div>

							<p className="mt-1 text-xs text-zinc-500">
								Created on {team.createdAt}
							</p>

							<div className="mt-6">
								<p className="mb-3 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
									Your lineup
								</p>

								<div className="grid grid-cols-5 gap-2">
									{team.tokens.map((token) => (
										<div
											className="flex min-w-0 flex-col items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 p-2"
											key={token.id}
										>
											<div className="flex size-9 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold text-zinc-300">
												{token.symbol.slice(0, 2)}
											</div>

											<span className="max-w-full truncate text-[10px] font-medium text-zinc-400">
												{token.symbol}
											</span>
										</div>
									))}
								</div>
							</div>

							<div className="mt-5 flex items-center justify-between text-xs">
								<span className="text-zinc-500">Team completion</span>

								<span className="font-medium text-lime-400">5/5 Tokens</span>
							</div>

							<div className="mt-2 h-1.5 rounded-full bg-lime-400" />
						</div>

						<div className="border-t border-zinc-800 p-5">
							<div className="mb-4 flex items-center justify-between text-xs">
								<span className="text-zinc-500">Payment status</span>

								<span className="flex items-center gap-1.5 text-emerald-400">
									<span className="size-1.5 rounded-full bg-emerald-400" />
									Confirmed
								</span>
							</div>

							<button
								className="h-10 w-full cursor-not-allowed rounded-lg bg-zinc-800 text-sm font-semibold text-zinc-500"
								disabled
								type="button"
							>
								Join Contest
							</button>
						</div>
					</article>
				))}
			</div>
		</main>
	);
};

export default MyTeamsPage;
