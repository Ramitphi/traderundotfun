"use client";

import {
	draftBotSquads,
	RUN_RULES,
	type TRunPickInput,
	validateSquad,
} from "@coinclash/packages";
import { useEffect, useMemo, useState } from "react";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { api } from "~/trpc/react";
import {
	ageLabel,
	compactUsd,
	HeatChip,
	signed,
	TokenAvatar,
	type TRunBoard,
	type TRunState,
} from "./runUi";

const SOURCE_LABELS = {
	TRENDING: "Trending",
	NEW: "New",
	MOVER: "Mover",
} as const;

interface Props {
	board: TRunBoard;
	state: TRunState;
	onPracticePlayed: (entryId: string) => void;
}

const BellCountdown = ({ startsAt }: { startsAt: Date }) => {
	const { formattedTime, isExpired } = useCountdown(startsAt);

	return (
		<span className="font-semibold text-amber-300 tabular-nums">
			{isExpired ? "Bell ringing…" : formattedTime}
		</span>
	);
};

const DraftView = ({ board, state, onPracticePlayed }: Props) => {
	const utils = api.useUtils();

	const { isConnected, connect } = useTradeWallet();

	const isPractice = board.format === "PRACTICE";

	const [picks, setPicks] = useState<TRunPickInput[]>([]);
	const [loadedSaved, setLoadedSaved] = useState(false);
	const [savedAt, setSavedAt] = useState<number | null>(null);
	const [copied, setCopied] = useState(false);

	// Start from the squad already saved for this player, once.
	useEffect(() => {
		if (loadedSaved || !state.mySquad) return;

		setPicks(state.mySquad);
		setLoadedSaved(true);
	}, [state.mySquad, loadedSaved]);

	const tokenById = useMemo(
		() => new Map(board.tokens.map((token) => [token.id, token])),
		[board.tokens],
	);

	const heatByToken = useMemo(
		() => new Map(board.tokens.map((token) => [token.id, token.heat])),
		[board.tokens],
	);

	const usedHeat = picks.reduce(
		(sum, pick) => sum + (heatByToken.get(pick.runTokenId) ?? 0),
		0,
	);

	const heatLeft = board.heatBudget - usedHeat;

	const problem = validateSquad(picks, heatByToken, board.heatBudget);

	const join = api.run.join.useMutation({
		onSuccess: async () => {
			setSavedAt(Date.now());
			await utils.run.state.invalidate({ runId: board.id });
			await utils.run.list.invalidate();
		},
	});

	const play = api.run.playPractice.useMutation({
		onSuccess: ({ entryId }) => onPracticePlayed(entryId),
	});

	const mutation = isPractice ? play : join;

	const add = (runTokenId: string) => {
		setSavedAt(null);
		setPicks((current) =>
			current.length >= RUN_RULES.squadSize ||
			current.some((pick) => pick.runTokenId === runTokenId)
				? current
				: [...current, { runTokenId, role: "NONE" }],
		);
	};

	const remove = (runTokenId: string) => {
		setSavedAt(null);
		setPicks((current) =>
			current.filter((pick) => pick.runTokenId !== runTokenId),
		);
	};

	/** Gives a token a role, taking it away from whichever token had it. Clicking again clears it. */
	const setRole = (runTokenId: string, role: "CAPTAIN" | "SHORT") => {
		setSavedAt(null);
		setPicks((current) => {
			const already =
				current.find((pick) => pick.runTokenId === runTokenId)?.role === role;

			return current.map((pick) =>
				pick.runTokenId === runTokenId
					? { ...pick, role: already ? "NONE" : role }
					: pick.role === role
						? { ...pick, role: "NONE" }
						: pick,
			);
		});
	};

	const quickPick = () => {
		const [squad] = draftBotSquads(
			board.tokens.map(({ id, heat }) => ({ id, heat })),
			1,
			String(Math.random()),
			board.heatBudget,
		);

		if (squad) {
			setSavedAt(null);
			setPicks(squad.picks);
		}
	};

	const submit = () => {
		if (problem) return;

		if (isPractice) {
			play.mutate({ runId: board.id, picks });
		} else if (isConnected) {
			join.mutate({ runId: board.id, picks });
		} else {
			connect();
		}
	};

	const copyLink = async () => {
		await navigator.clipboard.writeText(window.location.href);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
			<section className="min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
				<div className="border-b border-zinc-800 p-5">
					<h2 className="text-lg font-semibold">The board</h2>
					<p className="mt-1 text-sm text-zinc-500">
						{board.tokens.length} long-tail Solana tokens that passed the safety
						checks. Hotter tokens move more and cost more of your budget.
						{isPractice
							? " These are today's numbers; the hour you will replay is a mystery hour from the last two days."
							: ""}
					</p>
				</div>

				<div className="overflow-x-auto">
					<table className="w-full min-w-[640px] text-left text-sm">
						<thead className="border-b border-zinc-800 text-xs text-zinc-500">
							<tr>
								<th className="px-5 py-3 font-medium" scope="col">
									Token
								</th>
								<th className="px-3 py-3 font-medium" scope="col">
									Heat
								</th>
								<th className="px-3 py-3 text-right font-medium" scope="col">
									1h
								</th>
								<th className="px-3 py-3 text-right font-medium" scope="col">
									24h
								</th>
								<th className="px-3 py-3 text-right font-medium" scope="col">
									Liquidity
								</th>
								<th className="px-3 py-3 text-right font-medium" scope="col">
									Age
								</th>
								<th className="px-5 py-3 text-right font-medium" scope="col">
									Squad
								</th>
							</tr>
						</thead>

						<tbody className="divide-y divide-zinc-800/70">
							{board.tokens.map((token) => {
								const selected = picks.some(
									(pick) => pick.runTokenId === token.id,
								);

								const full = picks.length >= RUN_RULES.squadSize;
								const tooHot = token.heat > heatLeft;

								return (
									<tr
										className={selected ? "bg-lime-400/5" : undefined}
										key={token.id}
									>
										<td className="px-5 py-3">
											<div className="flex items-center gap-3">
												<TokenAvatar token={token} />

												<div className="max-w-40 min-w-0">
													<p className="truncate font-medium text-zinc-100">
														{token.symbol}
													</p>
													<p className="truncate text-xs text-zinc-500">
														{SOURCE_LABELS[token.source]} · {token.name}
													</p>
												</div>
											</div>
										</td>

										<td className="px-3 py-3">
											<HeatChip heat={token.heat} />
										</td>

										{[token.change1hPct, token.change24hPct].map(
											(change, index) => (
												<td
													className={`px-3 py-3 text-right tabular-nums ${
														change > 0
															? "text-emerald-400"
															: change < 0
																? "text-red-400"
																: "text-zinc-400"
													}`}
													// biome-ignore lint/suspicious/noArrayIndexKey: two fixed columns
													key={index}
												>
													{signed(change)}%
												</td>
											),
										)}

										<td className="px-3 py-3 text-right text-zinc-300 tabular-nums">
											{compactUsd(token.liquidityUsd)}
										</td>

										<td className="px-3 py-3 text-right text-zinc-400 tabular-nums">
											{ageLabel(token.poolCreatedAt)}
										</td>

										<td className="px-5 py-3 text-right">
											<button
												aria-label={`${selected ? "Remove" : "Add"} ${token.symbol}`}
												className={`w-[5.5rem] cursor-pointer rounded-md border px-2 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
													selected
														? "border-lime-400/40 bg-lime-400/10 text-lime-400"
														: "border-zinc-700 text-zinc-300 hover:border-lime-400 hover:text-lime-400"
												}`}
												disabled={!selected && (full || tooHot)}
												onClick={() =>
													selected ? remove(token.id) : add(token.id)
												}
												type="button"
											>
												{selected
													? "Remove"
													: full
														? "Squad full"
														: tooHot
															? "Too hot"
															: "Add"}
											</button>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</section>

			<aside className="h-fit rounded-xl border border-zinc-800 bg-zinc-900/30 lg:sticky lg:top-20">
				<div className="border-b border-zinc-800 p-5">
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-semibold">Your squad</h2>

						<button
							className="cursor-pointer text-xs font-medium text-zinc-400 underline-offset-2 hover:text-lime-400 hover:underline"
							onClick={quickPick}
							type="button"
						>
							Quick pick
						</button>
					</div>

					<div className="mt-4 flex items-center justify-between text-xs">
						<span className="text-zinc-500">Heat used</span>
						<span
							className={`font-semibold tabular-nums ${heatLeft < 0 ? "text-red-400" : "text-zinc-100"}`}
						>
							{usedHeat} / {board.heatBudget}
						</span>
					</div>

					<div
						aria-label="Heat used"
						aria-valuemax={board.heatBudget}
						aria-valuemin={0}
						aria-valuenow={usedHeat}
						className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800"
						role="progressbar"
					>
						<div
							className={`h-full rounded-full transition-[width] duration-300 ${
								usedHeat > board.heatBudget * 0.85
									? "bg-amber-400"
									: "bg-lime-400"
							}`}
							style={{
								width: `${Math.min(100, (usedHeat / board.heatBudget) * 100)}%`,
							}}
						/>
					</div>
				</div>

				<div className="space-y-2 p-5">
					{Array.from({ length: RUN_RULES.squadSize }, (_, slot) => {
						const pick = picks[slot];
						const token = pick ? tokenById.get(pick.runTokenId) : undefined;

						if (!pick || !token) {
							return (
								<div
									className="flex h-14 items-center gap-3 rounded-lg border border-dashed border-zinc-700 px-3 text-xs text-zinc-500"
									// biome-ignore lint/suspicious/noArrayIndexKey: fixed empty slots
									key={`empty-${slot}`}
								>
									<span className="flex size-8 items-center justify-center rounded-full border border-dashed border-zinc-700">
										+
									</span>
									Add a token from the board
								</div>
							);
						}

						return (
							<div
								className="flex h-14 items-center gap-3 rounded-lg border border-lime-400/20 bg-lime-400/5 px-3"
								key={token.id}
							>
								<TokenAvatar token={token} />

								<div className="min-w-0 flex-1">
									<p className="truncate text-sm font-medium text-zinc-100">
										{token.symbol}
									</p>
									<p className="text-[11px] text-zinc-500">{token.heat} heat</p>
								</div>

								{(
									[
										["CAPTAIN", "C", "Captain: scores double"],
										["SHORT", "S", "Short: scores in reverse"],
									] as const
								).map(([role, letter, title]) => (
									<button
										aria-label={`Make ${token.symbol} your ${role === "CAPTAIN" ? "Captain" : "Short"}`}
										aria-pressed={pick.role === role}
										className={`size-8 cursor-pointer rounded-md border text-xs font-bold transition-colors ${
											pick.role === role
												? role === "CAPTAIN"
													? "border-lime-400 bg-lime-400 text-zinc-950"
													: "border-fuchsia-400 bg-fuchsia-500/30 text-fuchsia-200"
												: "border-zinc-700 text-zinc-400 hover:border-zinc-500"
										}`}
										key={role}
										onClick={() => setRole(token.id, role)}
										title={title}
										type="button"
									>
										{letter}
									</button>
								))}

								<button
									aria-label={`Remove ${token.symbol}`}
									className="cursor-pointer px-1 text-lg text-zinc-500 hover:text-red-400"
									onClick={() => remove(token.id)}
									type="button"
								>
									×
								</button>
							</div>
						);
					})}

					<p className="pt-2 text-xs text-zinc-500">
						<span className="font-semibold text-lime-400">C</span> Captain
						scores double.{" "}
						<span className="font-semibold text-fuchsia-300">S</span> Short
						scores in reverse: you gain when it falls behind the board.
					</p>
				</div>

				<div className="border-t border-zinc-800 p-5">
					{!isPractice && board.startsAt ? (
						<div className="mb-4 flex items-center justify-between text-sm">
							<span className="text-zinc-400">Squads lock in</span>
							<BellCountdown startsAt={board.startsAt} />
						</div>
					) : null}

					<button
						className="h-11 w-full cursor-pointer rounded-lg bg-lime-400 text-sm font-bold text-zinc-950 transition-colors hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
						disabled={problem !== null || mutation.isPending}
						onClick={submit}
						type="button"
					>
						{mutation.isPending
							? "Locking in…"
							: problem
								? problem
								: isPractice
									? "Start the Time Machine"
									: !isConnected
										? "Connect wallet to lock in"
										: state.mySquad
											? "Update squad"
											: "Lock in squad"}
					</button>

					{mutation.error ? (
						<p className="mt-3 text-center text-xs text-red-400">
							{mutation.error.message}
						</p>
					) : savedAt ? (
						<p className="mt-3 text-center text-xs text-lime-400">
							Squad locked in. You can change it until the bell.
						</p>
					) : (
						<p className="mt-3 text-center text-xs text-zinc-500">
							{isPractice
								? "You play against nine house squads. No wallet needed."
								: `${state.players} ${state.players === 1 ? "player" : "players"} in so far. House bots fill empty seats at the bell.`}
						</p>
					)}

					{board.format === "DUEL" ? (
						<button
							className="mt-3 h-10 w-full cursor-pointer rounded-lg border border-zinc-700 text-sm font-semibold text-zinc-200 hover:border-lime-400 hover:text-lime-400"
							onClick={copyLink}
							type="button"
						>
							{copied ? "Link copied" : "Copy invite link"}
						</button>
					) : null}
				</div>
			</aside>
		</div>
	);
};

export default DraftView;
