"use client";

import {
	draftBotSquads,
	RUN_RULES,
	type TRunPickInput,
	validateSquad,
} from "@coinclash/packages";
import { useEffect, useMemo, useState } from "react";
import CoinGeckoCredit from "~/app/_components/CoinGeckoCredit";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { sealErrorMessage, useSealSquad } from "~/app/_hooks/useSealSquad";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { solLabel } from "~/onchain/seal";
import { api } from "~/trpc/react";
import {
	DevnetWallet,
	EntryFeeBox,
	FundsDialog,
	PrizePoolBox,
	SEAL_OVERHEAD_LAMPORTS,
	SealStatus,
} from "./OnchainPanels";
import {
	ageLabel,
	clock,
	compactUsd,
	HeatChip,
	pointsColor,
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

/** One colour per squad slot, shared by the heat bar and the squad list. */
const SLOT_COLORS = ["#b6f23c", "#8fd0ff", "#ffd43b", "#c5b8ff", "#f8a5f9"];

interface Props {
	board: TRunBoard;
	state: TRunState;
	onPracticePlayed: (entryId: string) => void;
}

const BellCountdown = ({ startsAt }: { startsAt: Date }) => {
	const bell = useCountdown(startsAt);

	return (
		<span className="text-warn font-mono font-semibold tabular-nums">
			{bell.isExpired ? "Bell ringing…" : clock(bell)}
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

	const onchain = board.onchain;
	const staked = onchain?.staked ?? false;
	const sealSquad = useSealSquad();
	const [sealing, setSealing] = useState(false);
	const [sealError, setSealError] = useState<string | null>(null);
	const [shortOf, setShortOf] = useState<{
		need: bigint;
		have: bigint;
	} | null>(null);

	const unsaved =
		!state.mySquad ||
		state.mySquad.length !== picks.length ||
		state.mySquad.some(
			(pick, slot) =>
				pick.runTokenId !== picks[slot]?.runTokenId ||
				pick.role !== picks[slot]?.role,
		);

	/** Signs the seal (and pays the fee of a staked Run) in the wallet, then saves the squad. */
	const sealAndLock = async () => {
		if (!onchain || problem) return;

		setSealing(true);
		setSealError(null);

		try {
			// Check the balance first, so a short wallet gets an offer of free
			// devnet SOL instead of a failed transaction in the wallet popup.
			const paying = staked && !(state.myOnchain?.joined ?? false);
			const need =
				(paying ? BigInt(onchain.entryFeeLamports) : 0n) +
				SEAL_OVERHEAD_LAMPORTS;
			const balance = await utils.run.devnetBalance
				.fetch(undefined, { staleTime: 0 })
				.catch(() => null);

			if (balance && BigInt(balance.lamports) < need) {
				setShortOf({ need, have: BigInt(balance.lamports) });
				return;
			}

			const seal = await sealSquad({
				programId: onchain.programId,
				runId: board.id,
				picks,
				joined: state.myOnchain?.joined ?? false,
			});

			await join.mutateAsync({ runId: board.id, picks, seal });
		} catch (error) {
			setSealError(sealErrorMessage(error));
		} finally {
			setSealing(false);
		}
	};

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
		} else if (isConnected && staked) {
			void sealAndLock();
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
		<div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_400px]">
			<section className="desk-panel min-w-0">
				<h2 className="desk-head">
					<span>The board</span>
					<span>Hotter tokens move more and cost more of your budget</span>
				</h2>

				<p className="border-line text-dim border-b px-3 py-2 text-xs">
					{board.tokens.length} long-tail Solana tokens that passed the safety
					checks.
					{isPractice
						? " These are today's numbers; the hour you will replay is a mystery hour from the last two days."
						: ""}{" "}
					<CoinGeckoCredit prefix="On-chain data powered by" />.
				</p>

				<div className="overflow-x-auto">
					<table className="w-full min-w-[760px] text-left">
						<thead>
							<tr className="border-line border-b">
								{(
									[
										["#", ""],
										["Token", ""],
										["Heat cost", ""],
										["1h", "text-right"],
										["24h", "text-right"],
										["Liquidity", "text-right"],
										["Age", "text-right"],
										["From", ""],
										["Squad", "text-right"],
									] as const
								).map(([heading, align]) => (
									<th
										className={`desk-label px-3 py-2 ${align}`}
										key={heading}
										scope="col"
									>
										{heading}
									</th>
								))}
							</tr>
						</thead>

						<tbody>
							{board.tokens.map((token, index) => {
								const selected = picks.some(
									(pick) => pick.runTokenId === token.id,
								);

								const full = picks.length >= RUN_RULES.squadSize;
								const tooHot = token.heat > heatLeft;

								return (
									<tr
										className={`border-line border-b last:border-b-0 ${selected ? "bg-accent/5 shadow-[inset_3px_0_var(--color-accent)]" : ""}`}
										key={token.id}
									>
										<td className="text-mute px-3 py-1.5 font-mono tabular-nums">
											{String(index + 1).padStart(2, "0")}
										</td>

										<td className="px-3 py-1.5">
											<div className="flex items-center gap-2.5">
												<TokenAvatar token={token} />

												<span className="text-ink font-mono font-semibold">
													{token.symbol}
												</span>

												<span className="text-mute max-w-36 truncate text-xs">
													{token.name}
												</span>
											</div>
										</td>

										<td className="px-3 py-1.5">
											<HeatChip heat={token.heat} />
										</td>

										{[token.change1hPct, token.change24hPct].map(
											(change, column) => (
												<td
													className={`px-3 py-1.5 text-right font-mono tabular-nums ${pointsColor(change)}`}
													// biome-ignore lint/suspicious/noArrayIndexKey: two fixed columns
													key={column}
												>
													{signed(change)}%
												</td>
											),
										)}

										<td className="text-ink px-3 py-1.5 text-right font-mono tabular-nums">
											{compactUsd(token.liquidityUsd)}
										</td>

										<td className="text-dim px-3 py-1.5 text-right font-mono tabular-nums">
											{ageLabel(token.poolCreatedAt)}
										</td>

										<td className="text-mute px-3 py-1.5 text-xs">
											{SOURCE_LABELS[token.source]}
										</td>

										<td className="px-3 py-1.5 text-right">
											<button
												aria-label={`${selected ? "Remove" : "Add"} ${token.symbol}`}
												className={`desk-btn min-h-7 w-24 px-0 ${selected ? "border-accent text-accent" : ""}`}
												disabled={!selected && (full || tooHot)}
												onClick={() =>
													selected ? remove(token.id) : add(token.id)
												}
												type="button"
											>
												{selected
													? "✓ In squad"
													: full
														? "Squad full"
														: tooHot
															? "Too hot"
															: "+ Add"}
											</button>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</section>

			<aside className="desk-panel h-fit lg:sticky lg:top-14">
				<div className="desk-head">
					<h2>Your squad</h2>

					<button
						className="text-ink hover:text-accent cursor-pointer font-mono text-[11px] font-semibold tracking-wider uppercase underline underline-offset-2"
						onClick={quickPick}
						type="button"
					>
						Quick pick
					</button>
				</div>

				<div className="border-line border-b px-3 py-3.5">
					<div className="flex items-baseline justify-between">
						<span className="desk-label">Heat budget</span>
						<span
							className={`font-mono text-[22px] font-semibold tabular-nums ${heatLeft < 0 ? "text-down" : "text-ink"}`}
						>
							{usedHeat}
							<span className="text-mute text-sm"> / {board.heatBudget}</span>
						</span>
					</div>

					<div
						aria-label="Heat used"
						aria-valuemax={board.heatBudget}
						aria-valuemin={0}
						aria-valuenow={usedHeat}
						className="bg-line mt-2 flex h-3.5 gap-px overflow-hidden"
						role="progressbar"
					>
						{picks.map((pick, slot) => (
							<span
								className="transition-[width] duration-300"
								key={pick.runTokenId}
								style={{
									backgroundColor: SLOT_COLORS[slot],
									width: `${((heatByToken.get(pick.runTokenId) ?? 0) / board.heatBudget) * 100}%`,
								}}
							/>
						))}
					</div>

					<p className="text-mute mt-1.5 text-right font-mono text-[10px]">
						{heatLeft >= 0 ? `${heatLeft} heat left` : `${-heatLeft} heat over`}
					</p>
				</div>

				<ol>
					{Array.from({ length: RUN_RULES.squadSize }, (_, slot) => {
						const pick = picks[slot];
						const token = pick ? tokenById.get(pick.runTokenId) : undefined;

						if (!pick || !token) {
							return (
								<li
									className="border-line text-mute flex h-11 items-center gap-2.5 border-b px-3 text-xs"
									// biome-ignore lint/suspicious/noArrayIndexKey: fixed empty slots
									key={`empty-${slot}`}
								>
									<span className="border-edge flex size-6 items-center justify-center rounded-full border border-dashed">
										+
									</span>
									Add a token from the board
								</li>
							);
						}

						return (
							<li
								className="border-line flex h-11 items-center gap-2.5 border-b pr-2"
								key={token.id}
							>
								<span
									aria-hidden="true"
									className="w-1.5 self-stretch"
									style={{ backgroundColor: SLOT_COLORS[slot] }}
								/>

								<TokenAvatar token={token} />

								<span className="text-ink min-w-0 flex-1 truncate font-mono font-semibold">
									{token.symbol}
								</span>

								<span className="text-dim font-mono text-xs tabular-nums">
									{token.heat} heat
								</span>

								{(
									[
										["CAPTAIN", "Captain ×2", "Captain: scores double"],
										["SHORT", "Short", "Short: scores in reverse"],
									] as const
								).map(([role, label, title]) => (
									<button
										aria-label={`Make ${token.symbol} your ${role === "CAPTAIN" ? "Captain" : "Short"}`}
										aria-pressed={pick.role === role}
										className={`desk-btn min-h-7 px-2 ${
											pick.role === role
												? role === "CAPTAIN"
													? "desk-btn-primary"
													: "border-short bg-short hover:border-short text-[#1a071a] hover:text-[#1a071a]"
												: "text-dim"
										}`}
										key={role}
										onClick={() => setRole(token.id, role)}
										title={title}
										type="button"
									>
										{label}
									</button>
								))}

								<button
									aria-label={`Remove ${token.symbol}`}
									className="text-dim hover:text-down cursor-pointer px-1 text-lg"
									onClick={() => remove(token.id)}
									type="button"
								>
									×
								</button>
							</li>
						);
					})}
				</ol>

				<p className="text-dim border-line border-b px-3 py-2.5 text-xs">
					<span className="text-accent font-semibold">Captain</span> scores
					double. <span className="text-short font-semibold">Short</span> scores
					in reverse: you gain when it falls behind the board.
				</p>

				<div className="p-3">
					{!isPractice && board.startsAt ? (
						<div className="mb-2.5 flex items-center justify-between">
							<span className="text-dim">Squads lock in</span>
							<BellCountdown startsAt={board.startsAt} />
						</div>
					) : null}

					{isPractice ? null : (
						<EntryFeeBox
							joined={state.myOnchain?.joined ?? false}
							onchain={onchain}
							players={state.players}
							sprint={board.format === "SPRINT"}
						/>
					)}

					{staked ? <PrizePoolBox runId={board.id} /> : null}

					<button
						className="desk-btn desk-btn-primary min-h-10 w-full text-xs"
						disabled={problem !== null || mutation.isPending || sealing}
						onClick={submit}
						type="button"
					>
						{sealing
							? "Approve in your wallet…"
							: mutation.isPending
								? "Locking in…"
								: problem
									? problem
									: isPractice
										? "Start the Time Machine"
										: !isConnected
											? "Connect wallet to lock in"
											: staked && !state.mySquad
												? `Pay ${solLabel(onchain?.entryFeeLamports ?? 0)} devnet SOL & lock in`
												: state.mySquad
													? staked
														? "Update squad (wallet approval)"
														: "Update squad"
													: "Lock in squad"}
					</button>

					{sealError ? (
						<p className="text-down mt-2 text-center text-xs">{sealError}</p>
					) : mutation.error ? (
						<p className="text-down mt-2 text-center text-xs">
							{mutation.error.message}
						</p>
					) : savedAt ? (
						<p className="text-accent mt-2 text-center text-xs">
							Squad locked in. You can change it until the bell.
						</p>
					) : (
						<p className="text-mute mt-2 text-center text-[11px]">
							{isPractice
								? "You play against nine house squads. No wallet needed."
								: staked
									? "Paying is your lock-in. Changes until the bell are free (one wallet approval)."
									: `${state.players} ${state.players === 1 ? "player" : "players"} in so far. House bots fill empty seats at the bell.`}
						</p>
					)}

					{onchain && isConnected ? (
						<>
							<SealStatus
								canSeal={!unsaved && problem === null}
								myOnchain={state.myOnchain}
								onchain={onchain}
								onSeal={() => void sealAndLock()}
								sealing={sealing}
							/>
							<DevnetWallet
								needLamports={staked ? BigInt(onchain.entryFeeLamports) : 0n}
							/>
						</>
					) : null}

					{shortOf ? (
						<FundsDialog
							haveLamports={shortOf.have}
							needLamports={shortOf.need}
							onClose={() => setShortOf(null)}
							onFunded={() => {
								setShortOf(null);
								void sealAndLock();
							}}
						/>
					) : null}

					{board.format === "DUEL" ? (
						<button
							className="desk-btn mt-2.5 min-h-9 w-full"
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
