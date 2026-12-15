"use client";

import {
	draftBotSquads,
	RUN_RULES,
	type TRunPickInput,
	validateSquad,
} from "@coinclash/packages";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCountdown } from "~/app/_hooks/useCountdown";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { api } from "~/trpc/react";
import { useGenerateRunEntryQuote } from "../../_hooks/useGenerateRunEntryQuote";
import { useRunEntryFee } from "../../_hooks/useRunEntryFee";
import { useRunPayment } from "../../_hooks/useRunPayment";
import { useRunPrizePool } from "../../_hooks/useRunPrizePool";
import { PaymentCancelledError } from "../../_hooks/useTeamPayment";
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

	const timerRef = useRef<null | ReturnType<typeof setTimeout>>(null);

	const { isConnected, connect } = useTradeWallet();

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [paymentError, setPaymentError] = useState<string | null>(null);
	const [paymentNeedsReview, setPaymentNeedsReview] = useState(false);
	const [picks, setPicks] = useState<TRunPickInput[]>([]);
	const [loadedSaved, setLoadedSaved] = useState(false);
	const [savedAt, setSavedAt] = useState<number | null>(null);
	const [copied, setCopied] = useState(false);

	const submitRef = useRef(false);
	const paymentAttemptRef = useRef(false);
	const { data, isLoading, isError } = useRunEntryFee(board.id);

	const isPractice = board.format === "PRACTICE";

	const hasJoined = Boolean(state.mySquad);

	const { generateRunEntryQuote, isRunQuotePending } =
		useGenerateRunEntryQuote();

	const { executeRunPayment, isVerifying } = useRunPayment();

	const { isPrizePoolError, isPrizePoolLoading, prizePoolData } =
		useRunPrizePool(board.id);

	const isPaidRun = board.entryFeeUsd > 0 && !isPractice;

	const requiresPayment = isPaidRun && !hasJoined;

	/** A paid entry is registered from the squad that was paid for, and cannot change after. */
	const isLocked = isPaidRun && hasJoined;

	// Start from the squad already saved for this player, once. A locked squad
	// always mirrors the server, so the board shows exactly what was paid for.
	useEffect(() => {
		if (!state.mySquad || (loadedSaved && !isLocked)) return;

		setPicks(state.mySquad);
		setLoadedSaved(true);
	}, [state.mySquad, loadedSaved, isLocked]);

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

	const isProcessing =
		isSubmitting || isRunQuotePending || isVerifying || mutation.isPending;

	// Editing stays open until the player pays, and pauses while a payment is in flight.
	const canEdit = !isLocked && !isProcessing;

	const isSubmitDisabled =
		isLocked ||
		problem !== null ||
		isProcessing ||
		paymentNeedsReview ||
		(requiresPayment && isConnected && (isLoading || isError || !data));

	const submitError = paymentError ?? mutation.error?.message;

	const add = (runTokenId: string) => {
		if (!canEdit) return;
		setSavedAt(null);
		setPicks((current) =>
			current.length >= RUN_RULES.squadSize ||
			current.some((pick) => pick.runTokenId === runTokenId)
				? current
				: [...current, { runTokenId, role: "NONE" }],
		);
	};

	const remove = (runTokenId: string) => {
		if (!canEdit) return;
		setSavedAt(null);
		setPicks((current) =>
			current.filter((pick) => pick.runTokenId !== runTokenId),
		);
	};

	/** Gives a token a role, taking it away from whichever token had it. Clicking again clears it. */
	const setRole = (runTokenId: string, role: "CAPTAIN" | "SHORT") => {
		if (!canEdit) return;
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
		if (!canEdit) return;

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

	const submit = async () => {
		if (
			isLocked ||
			problem ||
			submitRef.current ||
			isProcessing ||
			paymentAttemptRef.current
		) {
			return;
		}

		submitRef.current = true;
		setIsSubmitting(true);
		setPaymentError(null);

		try {
			if (isPractice) {
				await play.mutateAsync({
					runId: board.id,
					picks,
				});

				return;
			}

			if (!isConnected) {
				connect();
				return;
			}

			if (requiresPayment) {
				if (isLoading || isError || !data) {
					throw new Error("Entry fee is currently unavailable");
				}

				const { quote, signature } = await generateRunEntryQuote({
					picks,
					runId: board.id,
				});

				paymentAttemptRef.current = true;

				const runEntryId = await executeRunPayment({
					quote,
					signature,
				});

				if (!runEntryId) {
					throw new Error("Unable to confirm squad registration");
				}

				setSavedAt(Date.now());
				setLoadedSaved(true);

				await Promise.all([
					utils.run.state.invalidate({
						runId: board.id,
					}),
					utils.run.list.invalidate(),
					utils.wallet.getBalance.invalidate(),
				]);

				const updatedState = await utils.run.state.fetch({
					runId: board.id,
				});

				if (!updatedState.mySquad) {
					throw new Error("Payment completed but squad refresh failed");
				}

				paymentAttemptRef.current = false;

				return;
			}

			await join.mutateAsync({
				runId: board.id,
				picks,
			});
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "Something went wrong. Please try again.";

			setPaymentError(message);

			// Cancelled in the wallet before anything was sent: safe to try again.
			if (error instanceof PaymentCancelledError) {
				paymentAttemptRef.current = false;
			}

			if (paymentAttemptRef.current) {
				setPaymentNeedsReview(true);
			}

			console.error("Failed to lock in squad:", error);
		} finally {
			submitRef.current = false;
			setIsSubmitting(false);
		}
	};

	const copyLink = async () => {
		await navigator.clipboard.writeText(window.location.href);
		setCopied(true);

		if (timerRef.current !== null) {
			clearTimeout(timerRef.current);
		}
		timerRef.current = setTimeout(() => setCopied(false), 2000);
	};

	useEffect(() => {
		return () => {
			if (timerRef.current !== null) {
				clearTimeout(timerRef.current);
			}
		};
	}, []);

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
						: ""}
				</p>

				<div className="overflow-x-auto">
					<table className="w-full min-w-190 text-left">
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
												disabled={!canEdit || (!selected && (full || tooHot))}
												onClick={() =>
													selected ? remove(token.id) : add(token.id)
												}
												type="button"
											>
												{selected
													? isLocked
														? "✓ Locked"
														: "✓ In squad"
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

					{isLocked ? (
						<span className="text-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
							Locked
						</span>
					) : (
						<button
							className="text-ink hover:text-accent cursor-pointer font-mono text-[11px] font-semibold tracking-wider uppercase underline underline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
							disabled={!canEdit}
							onClick={quickPick}
							type="button"
						>
							Quick pick
						</button>
					)}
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
										disabled={!canEdit}
										key={role}
										onClick={() => setRole(token.id, role)}
										title={title}
										type="button"
									>
										{label}
									</button>
								))}

								{isLocked ? null : (
									<button
										aria-label={`Remove ${token.symbol}`}
										className="text-dim hover:text-down cursor-pointer px-1 text-lg disabled:cursor-not-allowed disabled:opacity-50"
										disabled={!canEdit}
										onClick={() => remove(token.id)}
										type="button"
									>
										×
									</button>
								)}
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

					{!isPractice && !isLocked && (
						<div className="border-accent bg-accent/2 mb-3 rounded-md border px-3 py-3">
							<div className="flex items-center justify-between">
								<span className="desk-label">Entry fee</span>

								<div className="text-right">
									{isLocked ? (
										<span className="text-accent font-mono text-xs">
											Paid · you're in
										</span>
									) : hasJoined ? (
										<span className="text-accent font-mono text-xs">
											Squad update is free
										</span>
									) : !requiresPayment ? (
										<span className="text-accent font-mono text-xs">
											Free entry
										</span>
									) : isLoading ? (
										<span className="text-mute animate-pulse text-xs">
											Calculating...
										</span>
									) : isError || !data ? (
										<span className="text-down text-xs">Fee unavailable</span>
									) : (
										<>
											<p className="text-accent font-mono text-lg font-semibold tabular-nums">
												{data.feeSol.toFixed(9)} SOL
											</p>

											<p className="text-mute font-mono text-xs">
												= ${data.feeUsd.toFixed(2)} USD
											</p>
										</>
									)}
								</div>
							</div>
						</div>
					)}

					{!isPractice && board.entryFeeUsd > 0 && (
						<div className="border-line mb-3 rounded-md border px-3 py-3">
							<div className="flex items-center justify-between">
								<div>
									<span className="desk-label">Prize pool</span>
								</div>

								<div className="text-right">
									{isPrizePoolLoading ? (
										<span className="text-mute animate-pulse text-xs">
											Calculating...
										</span>
									) : isPrizePoolError || !prizePoolData ? (
										<span className="text-down text-xs">
											Prize pool unavailable
										</span>
									) : (
										<>
											<p className="text-accent font-mono text-lg font-semibold tabular-nums">
												{(
													Number(prizePoolData.prizePoolLamports) /
													1_000_000_000
												).toFixed(6)}{" "}
												SOL
											</p>

											<p className="text-mute font-mono text-xs">
												{prizePoolData.paidPlayers} paid participants
											</p>
										</>
									)}
								</div>
							</div>
						</div>
					)}

					<button
						className="desk-btn desk-btn-primary min-h-10 w-full text-xs"
						disabled={isSubmitDisabled}
						onClick={submit}
						type="button"
					>
						{isRunQuotePending
							? "Generating payment quote…"
							: isVerifying
								? "Verifying payment…"
								: isProcessing
									? requiresPayment
										? "Processing payment…"
										: "Locking in…"
									: isLocked
										? "Joined · squad locked"
										: paymentNeedsReview
											? "Payment needs review"
											: problem
												? problem
												: isPractice
													? "Start the Time Machine"
													: !isConnected
														? requiresPayment
															? "Connect wallet to join"
															: "Connect wallet to lock in"
														: hasJoined
															? "Update squad"
															: requiresPayment
																? "Pay & Join Contest"
																: "Lock in squad"}
					</button>

					{submitError ? (
						<p className="text-down mt-2 text-center text-xs">{submitError}</p>
					) : isLocked ? (
						<p className="text-accent mt-2 text-center text-xs">
							You're in. Your squad is locked for this contest.
						</p>
					) : savedAt ? (
						<p className="text-accent mt-2 text-center text-xs">
							Squad locked in. You can change it until the bell.
						</p>
					) : (
						<p className="text-mute mt-2 text-center text-[11px]">
							{isPractice
								? "You play against nine house squads. No wallet needed."
								: requiresPayment
									? "Build and edit your squad freely. You only pay when you join, and it locks once payment is confirmed."
									: `${state.players} ${state.players === 1 ? "player" : "players"} in so far. House bots fill empty seats at the bell.`}
						</p>
					)}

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
