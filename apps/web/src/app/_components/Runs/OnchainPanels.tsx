"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { sha256, toHex } from "~/onchain/hashes";
import { explorerAccount, explorerTx, solLabel } from "~/onchain/seal";
import { api } from "~/trpc/react";
import type { TRunBoard, TRunState } from "./runUi";

export type TOnchainBoard = NonNullable<TRunBoard["onchain"]>;

const short = (value: string) => `${value.slice(0, 6)}…${value.slice(-6)}`;

const TxLink = ({ signature, label }: { signature: string; label?: string }) =>
	/^[1-9A-HJ-NP-Za-km-z]{60,100}$/.test(signature) ? (
		<a
			className="text-accent font-mono underline underline-offset-2"
			href={explorerTx(signature)}
			rel="noreferrer"
			target="_blank"
		>
			{label ?? short(signature)} ↗
		</a>
	) : (
		<span className="text-dim font-mono">{label ?? "done"}</span>
	);

/** Devnet SOL balance and a one-click top-up from the house. */
export const DevnetWallet = ({ needLamports }: { needLamports: bigint }) => {
	const { isConnected, address } = useTradeWallet();
	const utils = api.useUtils();

	const balance = api.run.devnetBalance.useQuery(undefined, {
		enabled: isConnected,
		refetchInterval: 20_000,
	});

	const topUp = api.run.topUp.useMutation({
		onSuccess: () => utils.run.devnetBalance.invalidate(),
	});

	if (!isConnected || !balance.data) return null;

	const lamports = BigInt(balance.data.lamports);
	// Room for the fee, the Entry account's rent and network fees.
	const low = lamports < needLamports + SEAL_OVERHEAD_LAMPORTS;

	return (
		<div className="border-line mt-2.5 border-t pt-2.5 text-xs">
			<div className="flex items-center justify-between">
				<span className="text-dim">Your wallet</span>
				<span className="font-mono tabular-nums">
					{solLabel(lamports)} devnet SOL
				</span>
			</div>

			{low ? (
				<button
					className="desk-btn mt-2 min-h-8 w-full"
					disabled={topUp.isPending}
					onClick={() => topUp.mutate()}
					type="button"
				>
					{topUp.isPending
						? "Sending free devnet SOL…"
						: "Get free devnet SOL (test money)"}
				</button>
			) : null}

			{topUp.error ? (
				<p className="text-down mt-1.5">
					{topUp.error.message}{" "}
					{address ? (
						<a
							className="text-accent underline underline-offset-2"
							href="https://faucet.solana.com"
							onClick={() => void navigator.clipboard?.writeText(address)}
							rel="noreferrer"
							target="_blank"
						>
							Open faucet.solana.com (your address is copied) ↗
						</a>
					) : null}
				</p>
			) : topUp.data ? (
				<p className="text-accent mt-1.5">
					Sent {solLabel(topUp.data.lamports)} devnet SOL.{" "}
					<TxLink label="View" signature={topUp.data.signature} />
				</p>
			) : null}
		</div>
	);
};

/** Network fees and the Entry account's rent, on top of any entry fee. */
export const SEAL_OVERHEAD_LAMPORTS = 5_000_000n;

/**
 * Shown instead of the wallet popup when the wallet cannot cover the entry
 * fee: one click gets free devnet SOL from the house, then the payment goes on.
 */
export const FundsDialog = ({
	needLamports,
	haveLamports,
	onFunded,
	onClose,
}: {
	needLamports: bigint;
	haveLamports: bigint;
	onFunded: () => void;
	onClose: () => void;
}) => {
	const { address } = useTradeWallet();
	const utils = api.useUtils();
	const [waiting, setWaiting] = useState(false);
	const [stillShort, setStillShort] = useState(false);

	const topUp = api.run.topUp.useMutation();

	const getSolAndPay = async () => {
		setStillShort(false);

		try {
			await topUp.mutateAsync();
		} catch {
			return;
		}

		// The transfer is confirmed when the call returns, but RPC nodes can lag.
		setWaiting(true);
		for (let attempt = 0; attempt < 10; attempt++) {
			const balance = await utils.run.devnetBalance
				.fetch(undefined, { staleTime: 0 })
				.catch(() => null);

			if (balance && BigInt(balance.lamports) >= needLamports) {
				setWaiting(false);
				onFunded();
				return;
			}

			await new Promise((resolve) => setTimeout(resolve, 1500));
		}
		setWaiting(false);
		setStillShort(true);
	};

	const busy = topUp.isPending || waiting;

	return (
		<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
			<dialog
				aria-labelledby="funds-title"
				className="desk-panel text-ink relative m-0 w-full max-w-sm p-5"
				open
			>
				<h2 className="font-mono text-base font-bold" id="funds-title">
					Your wallet needs devnet SOL
				</h2>

				<p className="text-dim mt-2 text-sm leading-relaxed">
					Joining takes about{" "}
					<b className="text-ink font-mono">{solLabel(needLamports)}</b> devnet
					SOL (the entry fee plus network fees). Your wallet has{" "}
					<b className="text-ink font-mono">{solLabel(haveLamports)}</b>. Devnet
					SOL is free test money with no real value.
				</p>

				<button
					className="desk-btn desk-btn-primary mt-4 min-h-10 w-full text-xs"
					disabled={busy}
					onClick={() => void getSolAndPay()}
					type="button"
				>
					{topUp.isPending
						? "Sending free devnet SOL…"
						: waiting
							? "Waiting for it to arrive…"
							: "Get free devnet SOL & pay"}
				</button>

				{topUp.error || stillShort ? (
					<p className="text-down mt-3 text-xs leading-relaxed">
						{topUp.error
							? topUp.error.message
							: "The top-up was not enough for this Run."}{" "}
						{address ? (
							<a
								className="text-accent underline underline-offset-2"
								href="https://faucet.solana.com"
								onClick={() => void navigator.clipboard?.writeText(address)}
								rel="noreferrer"
								target="_blank"
							>
								Open faucet.solana.com (your address is copied) ↗
							</a>
						) : null}
					</p>
				) : topUp.data ? (
					<p className="text-accent mt-3 text-xs">
						Sent {solLabel(topUp.data.lamports)} devnet SOL.{" "}
						<TxLink label="View" signature={topUp.data.signature} />
					</p>
				) : null}

				<button
					className="text-dim hover:text-ink mt-3 w-full cursor-pointer text-center text-xs underline underline-offset-2"
					disabled={busy}
					onClick={onClose}
					type="button"
				>
					Not now
				</button>
			</dialog>
		</div>
	);
};

/**
 * The entry fee above the lock-in button, in the style of the paid-entry
 * design: free, or a devnet SOL fee with what happens if too few pay.
 */
export const EntryFeeBox = ({
	onchain,
	joined,
	players,
	sprint = false,
}: {
	onchain: TOnchainBoard | null;
	joined: boolean;
	players: number;
	/** A Sprint has house squads, no minimum and no cancellation. */
	sprint?: boolean;
}) => {
	if (!onchain?.staked) {
		return (
			<div className="border-line mb-2.5 flex items-center justify-between border px-3 py-2.5">
				<span className="desk-label">Entry fee</span>
				<span className="text-accent font-mono text-xs">Free entry</span>
			</div>
		);
	}

	return (
		<div className="border-accent bg-accent/2 mb-2.5 border px-3 py-2.5 text-xs">
			<div className="flex items-center justify-between">
				<span className="desk-label">Entry fee</span>
				{joined ? (
					<span className="text-accent font-mono">Paid · you're in</span>
				) : (
					<span className="text-right">
						<span className="text-accent block font-mono text-base font-semibold tabular-nums">
							{solLabel(onchain.entryFeeLamports)} devnet SOL
						</span>
						{onchain.entryFeeUsd ? (
							<span className="text-mute font-mono">
								about ${onchain.entryFeeUsd}
							</span>
						) : null}
					</span>
				)}
			</div>

			<p className="text-dim mt-2">
				Devnet SOL is test money with no real value. Fees are held by the
				traderun.fun program on Solana;{" "}
				{sprint ? "the paying players" : "winners"} get 80% (all of it with two
				players, otherwise 50/30/20 to the top three) and 20% goes to the house.
				{joined
					? " You can change your squad until the bell at no extra fee."
					: ""}
			</p>

			<p className="text-warn mt-2">
				{sprint
					? `${players === 0 ? "Nobody has" : players === 1 ? "1 player has" : `${players} players have`} paid so far. House squads fill the room and compete for rank, but they are never paid. No minimum: if you are the only payer, the whole 80% comes back to you.`
					: players < 2
						? `${players === 0 ? "Nobody has" : "1 player has"} paid so far. If fewer than 2 players have paid by the bell, the Run is cancelled and every fee comes back automatically.`
						: `${players} players have paid. No house bots in a paid Run.`}
			</p>
		</div>
	);
};

/** The pool of a paid Run, read from its account on Solana. */
export const PrizePoolBox = ({ runId }: { runId: string }) => {
	const pool = api.run.pool.useQuery({ runId }, { refetchInterval: 15_000 });

	if (!pool.data) return null;

	return (
		<div className="border-line mb-2.5 flex items-center justify-between border px-3 py-2.5 text-xs">
			<span className="desk-label">Prize pool</span>
			<span className="text-right">
				<span className="text-accent block font-mono text-base font-semibold tabular-nums">
					{solLabel(pool.data.prizePoolLamports)} devnet SOL
				</span>
				<span className="text-mute font-mono">
					80% of {pool.data.paidPlayers} paid{" "}
					{pool.data.paidPlayers === 1 ? "entry" : "entries"}
					{pool.data.source === "chain" ? " · on Solana" : ""}
				</span>
			</span>
		</div>
	);
};

/** The seal state of the player's squad, and the optional seal for a free Run. */
export const SealStatus = ({
	onchain,
	myOnchain,
	canSeal,
	sealing,
	onSeal,
}: {
	onchain: TOnchainBoard;
	myOnchain: TRunState["myOnchain"];
	/** The saved squad matches what is on screen. */
	canSeal: boolean;
	sealing: boolean;
	onSeal: () => void;
}) => {
	if (myOnchain?.sealed && myOnchain.sealSig) {
		return (
			<p className="text-accent mt-2 text-center text-xs">
				✓ Sealed on Solana: your squad is fixed and hidden until the bell.{" "}
				<TxLink label="Proof" signature={myOnchain.sealSig} />
			</p>
		);
	}

	if (onchain.staked || !myOnchain || !canSeal) return null;

	return (
		<div className="border-line mt-2.5 border-t pt-2.5">
			<button
				className="desk-btn min-h-9 w-full"
				disabled={sealing}
				onClick={onSeal}
				type="button"
			>
				{sealing
					? "Approve in your wallet…"
					: "Seal my squad on Solana (optional)"}
			</button>
			<p className="text-mute mt-1.5 text-center text-[11px]">
				Records a fingerprint of your squad on Solana devnet, so anyone can
				check it was fixed before the bell. Your picks stay hidden until then.
				Costs a tiny amount of free devnet SOL.
			</p>
		</div>
	);
};

/** A second-by-second clock, only while `on`. */
const useNow = (on: boolean) => {
	const [now, setNow] = useState(() => Date.now());

	useEffect(() => {
		if (!on) return;
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, [on]);

	return now;
};

const clock = (ms: number) => {
	const seconds = Math.max(0, Math.ceil(ms / 1000));
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

/**
 * After a Run ends: the player's prize or refund, with a button to have the
 * house send it now. The house signs and pays the fee, so the player signs
 * nothing. Free Runs get a pointer to the paid ones instead.
 */
export const ClaimBox = ({
	runId,
	onchain,
	myOnchain,
	endsAt,
	tickSeconds,
	compact = false,
}: {
	runId: string;
	onchain: TOnchainBoard | null;
	myOnchain: TRunState["myOnchain"];
	endsAt: Date | null;
	tickSeconds: number;
	compact?: boolean;
}) => {
	const utils = api.useUtils();
	const claim = api.run.claim.useMutation({
		onSuccess: () => {
			void utils.run.state.invalidate({ runId });
			void utils.run.verify.invalidate({ runId });
		},
	});

	const staked = Boolean(onchain?.staked);
	const joined = Boolean(myOnchain?.joined);
	const cancelled = myOnchain?.status === "CANCELLED";
	const prize =
		myOnchain?.prizeLamports && myOnchain.prizeLamports !== "0"
			? myOnchain.prizeLamports
			: null;
	const settled = myOnchain?.status === "SETTLED";
	// Scored after the last minute's prices land, then settled on chain.
	const readyAt = endsAt
		? endsAt.getTime() + tickSeconds * 1000 + 15_000
		: Number.POSITIVE_INFINITY;
	const waiting = staked && joined && !cancelled && !settled;
	const now = useNow(waiting && Date.now() < readyAt);

	const text = compact ? "text-[12px]" : "text-sm";
	const row = `flex flex-wrap items-center gap-2 ${text}`;

	if (!staked) {
		return (
			<p className={`text-dim ${text}`}>
				Free Run: points only.{" "}
				<Link className="text-accent underline underline-offset-2" href="/runs">
					Play a paid Lobby or Sprint
				</Link>{" "}
				to win devnet SOL.
			</p>
		);
	}

	if (!joined) return null;

	const result = claim.data;
	const paidSig = result?.signature ?? myOnchain?.payoutSig ?? null;
	const delivered =
		Boolean(myOnchain?.payoutSig) ||
		result?.state === "PAID" ||
		result?.state === "REFUNDED";
	const amount = cancelled
		? solLabel(onchain?.entryFeeLamports ?? "0")
		: solLabel(result?.lamports ?? prize ?? "0");

	if (delivered) {
		return (
			<p className={`text-accent ${row}`}>
				<span className="font-semibold">
					✓ {amount} devnet SOL{" "}
					{cancelled || result?.state === "REFUNDED" ? "refunded" : "paid"}
				</span>
				{paidSig && paidSig !== "claimed-by-player" ? (
					<>
						<span className="text-mute">·</span>
						<TxLink label="View on Explorer" signature={paidSig} />
					</>
				) : (
					<span className="text-dim">· claimed from your wallet</span>
				)}
			</p>
		);
	}

	if (result?.state === "NO_PRIZE" || (settled && !prize)) {
		return (
			<p className={`text-dim ${text}`}>
				No prize this time. Prizes go to the top paying players.
			</p>
		);
	}

	const notReady = waiting && now < readyAt;
	const label = claim.isPending
		? "Sending…"
		: notReady
			? `Prize ready in ${clock(readyAt - now)}`
			: cancelled
				? `Claim refund ${amount} devnet SOL`
				: prize
					? `Claim ${amount} devnet SOL`
					: "Check my prize";

	return (
		<div className={row}>
			<button
				className="desk-btn desk-btn-primary"
				disabled={notReady || claim.isPending}
				onClick={() => claim.mutate({ runId })}
				type="button"
			>
				{label}
			</button>
			{result?.state === "PENDING" ? (
				<span className="text-dim text-xs">
					Solana is still settling this Run. Try again in a moment.
				</span>
			) : null}
			{claim.error ? (
				<span className="text-down text-xs">
					Could not send it: {claim.error.message} Try again.
				</span>
			) : (
				<span className="text-mute text-xs">
					The house sends it; you sign nothing.
				</span>
			)}
		</div>
	);
};

/** Prize, refund or nothing, once a staked Run is over. */
export const PayoutBanner = ({
	onchain,
	myOnchain,
}: {
	onchain: TOnchainBoard | null;
	myOnchain: TRunState["myOnchain"];
}) => {
	if (!onchain?.staked || !myOnchain) return null;

	if (myOnchain.status === "CANCELLED") {
		return (
			<p className="desk-panel border-warn/50 text-warn mb-3 px-3 py-2 text-xs">
				{myOnchain.cancelReason === "MISSING_SQUAD"
					? "A player paid on Solana but their squad never reached the game, so the Run could not be ranked fairly. It was cancelled on Solana and every entry fee was returned."
					: "Fewer than 2 players paid before the bell, so this Run was cancelled on Solana and every entry fee was returned."}{" "}
				{myOnchain.joined ? (
					myOnchain.payoutSig ? (
						<>
							Your {solLabel(onchain.entryFeeLamports)} devnet SOL is back.{" "}
							<TxLink label="Refund" signature={myOnchain.payoutSig} />
						</>
					) : (
						"Claim your refund below."
					)
				) : null}
			</p>
		);
	}

	if (!myOnchain.joined) return null;

	if (myOnchain.status === "SETTLED" && myOnchain.prizeLamports) {
		return (
			<p className="desk-panel border-accent bg-accent/10 text-accent mb-3 px-4 py-3 text-sm">
				<span className="text-base font-bold">
					🏆 You won {solLabel(myOnchain.prizeLamports)} devnet SOL.
				</span>{" "}
				{myOnchain.payoutSig ? (
					<>
						It was sent to your wallet by the traderun.fun program.{" "}
						<TxLink label="Payout" signature={myOnchain.payoutSig} />
					</>
				) : (
					"Claim it with the button below the scores."
				)}
			</p>
		);
	}

	return null;
};

/** Recomputes a hash in the browser and says whether it matches. */
const HashCheck = ({ text, hash }: { text: string; hash: string }) => {
	const [match, setMatch] = useState<boolean | null>(null);

	useEffect(() => {
		let live = true;
		void sha256(text).then((digest) => {
			if (live) setMatch(toHex(digest) === hash);
		});
		return () => {
			live = false;
		};
	}, [text, hash]);

	return match === null ? null : match ? (
		<span className="text-accent">✓ matches</span>
	) : (
		<span className="text-down">✗ does not match</span>
	);
};

const Row = ({
	label,
	hash,
	text,
	signature,
}: {
	label: string;
	hash: string | null;
	text?: string | null;
	signature?: string | null;
}) => (
	<div className="border-line border-b px-3 py-2 last:border-b-0">
		<div className="flex flex-wrap items-center justify-between gap-2">
			<span className="desk-label">{label}</span>
			{signature ? <TxLink label="Transaction" signature={signature} /> : null}
		</div>
		{hash ? (
			<p className="mt-1 font-mono text-[11px] break-all">
				{hash} {text ? <HashCheck hash={hash} text={text} /> : null}
			</p>
		) : (
			<p className="text-mute mt-1 text-[11px]">Not recorded yet.</p>
		)}
		{text ? (
			<details className="mt-1">
				<summary className="text-dim cursor-pointer text-[11px]">
					What was hashed
				</summary>
				<pre className="bg-line/30 mt-1 max-h-48 overflow-auto p-2 text-[10px] whitespace-pre-wrap">
					{text}
				</pre>
			</details>
		) : null}
	</div>
);

/** The Verify area: every hash this Run put on Solana, with links and a re-check. */
export const VerifyPanel = ({ runId }: { runId: string }) => {
	const verify = api.run.verify.useQuery(
		{ runId },
		{ refetchInterval: 30_000 },
	);
	const data = verify.data;

	if (!data) return null;

	const mine = data.entries.find(({ isMe }) => isMe);

	return (
		<section className="desk-panel mt-3">
			<h2 className="desk-head">
				<span>Verify on Solana</span>
				<a
					className="hover:text-accent underline underline-offset-2"
					href={explorerAccount(data.runAddress)}
					rel="noreferrer"
					target="_blank"
				>
					Run account ↗
				</a>
			</h2>

			<p className="text-dim border-line border-b px-3 py-2 text-xs">
				This Run is recorded on Solana devnet. The chain guarantees the board
				was fixed when the Run opened, each sealed squad was fixed before the
				bell
				{data.staked
					? ", entry fees are held by the program, and the 80/20 split and refunds"
					: ""}
				. It does not guarantee the scores: they are calculated by traderun.fun
				from CoinGecko prices, and the house key reports the result. The result
				hash makes that report tamper-evident.
			</p>

			<Row
				hash={data.boardHash}
				label="Board hash (recorded when the Run opened)"
				signature={data.createSig}
				text={data.boardPreimage}
			/>

			{mine ? (
				<Row
					hash={mine.commitment}
					label="Your sealed squad"
					signature={mine.sealSig}
					text={mine.squadPreimage}
				/>
			) : null}

			<Row
				hash={data.resultHash}
				label="Result hash (recorded at settlement)"
				signature={data.settleSig}
				text={data.resultPreimage}
			/>

			{data.entries.some(({ isMe, salt }) => !isMe && salt) ? (
				<details className="px-3 py-2">
					<summary className="text-dim cursor-pointer text-xs">
						Everyone's sealed squads, revealed after the bell
					</summary>
					<ul className="mt-1">
						{data.entries
							.filter(({ isMe }) => !isMe)
							.map((entry) => (
								<li className="py-1 text-[11px]" key={entry.wallet}>
									<span className="font-semibold">{entry.name}</span>{" "}
									<span className="font-mono">
										{entry.commitment ? short(entry.commitment) : "—"}
									</span>{" "}
									{entry.squadPreimage && entry.commitment ? (
										<HashCheck
											hash={entry.commitment}
											text={entry.squadPreimage}
										/>
									) : null}{" "}
									{entry.sealSig ? <TxLink signature={entry.sealSig} /> : null}
									{entry.prizeLamports ? (
										<span className="text-accent">
											{" "}
											won {solLabel(entry.prizeLamports)} SOL
										</span>
									) : null}
								</li>
							))}
					</ul>
				</details>
			) : null}
		</section>
	);
};

type TJourneyStage = {
	label: string;
	/** What to do now, or what is happening, in one line. */
	now: string;
	done: boolean;
	/** Passed without taking part (a spectator after the bell). */
	skipped?: boolean;
	/** The matching on-chain step, when this stage has one. */
	chain?: { text: string; label: string; signature: string | null | undefined };
	/** A button for this stage (the Payout stage's claim). */
	action?: ReactNode;
};

/**
 * The Sprint journey: every stage from drafting to payout, the current one
 * highlighted with what to do now, and the Solana transaction behind each
 * stage linked to the explorer as it happens.
 */
export const SprintJourney = ({
	runId,
	onchain,
	startsAt,
	endsAt,
	tickSeconds,
	state,
}: {
	runId: string;
	onchain: TOnchainBoard | null;
	startsAt: Date | null;
	endsAt: Date | null;
	tickSeconds: number;
	state: TRunState;
}) => {
	const verify = api.run.verify.useQuery(
		{ runId },
		{ enabled: onchain !== null, refetchInterval: 10_000 },
	);
	const data = verify.data;
	const paid = onchain?.staked ?? false;

	const mine = data?.entries.find(({ isMe }) => isMe);
	const live = state.live;
	const me = live?.entries.find(({ isMe }) => isMe);
	const drafting = state.status === "DRAFTING";
	const hasSquad = drafting ? state.mySquad !== null : me !== undefined;
	const lockedIn = paid ? Boolean(state.myOnchain?.joined) : hasSquad;
	const settled = Boolean(live?.settled);
	const resultOnChain = !onchain || Boolean(data?.settleSig);
	const prize = state.myOnchain?.prizeLamports;
	const won = Boolean(prize && prize !== "0");
	const bellAt = startsAt ? startsAt.toISOString().slice(11, 16) : "";
	const fee = onchain ? solLabel(onchain.entryFeeLamports) : "0";

	const stages: TJourneyStage[] = [
		{
			label: "Draft",
			now: "Pick 5 tokens within 100 heat. Make one your Captain (double points) and one your Short (scores when it falls).",
			done: hasSquad || !drafting,
		},
		{
			label: paid ? "Lock in & pay" : "Lock in",
			now:
				!drafting && !lockedIn
					? "You did not join this Sprint. Watch it here, or start a new one from the Runs page."
					: paid
						? `Click Pay ${fee} devnet SOL & lock in, then approve in your wallet. Test money, no real value.`
						: "Click Lock in squad. You can change it until the bell.",
			done: lockedIn || !drafting,
			skipped: !drafting && !lockedIn,
			chain: onchain
				? {
						text: paid
							? `Your wallet pays ${fee} devnet SOL into the program and seals a fingerprint of your squad.`
							: "Optional: seal a fingerprint of your squad on Solana.",
						label: "Seal",
						signature: mine?.sealSig ?? state.myOnchain?.sealSig,
					}
				: undefined,
		},
		{
			label: "Bell",
			now: drafting
				? `At ${bellAt} UTC squads freeze. Change yours for free until then.`
				: "Squads are frozen and revealed. House squads joined to fill the room.",
			done: !drafting,
			chain: onchain
				? {
						text: "After the bell the program refuses any new entry or change.",
						label: "Run",
						signature: data?.createSig,
					}
				: undefined,
		},
		{
			label: "Live",
			now:
				live && !settled
					? `Minute ${live.tick} of ${live.totalTicks}.${me ? ` You are #${me.rank} of ${live.entries.length}.` : ""} Scores update every minute from CoinGecko prices.`
					: "Every minute your tokens are scored against the board average.",
			done: settled || (live !== null && live.tick >= live.totalTicks),
		},
		{
			label: "Result",
			now: settled
				? me
					? `You finished #${me.rank} of ${live?.entries.length ?? 0}.`
					: "Final ranking is in."
				: "When the 10 minutes are up, the last minute is scored and the result is recorded.",
			done: settled && resultOnChain,
			chain: onchain
				? {
						text: paid
							? "The house records the result's fingerprint and the prizes; the program pays 20% to the treasury."
							: "The house records a fingerprint of the result.",
						label: "Result",
						signature: data?.settleSig,
					}
				: undefined,
		},
		{
			label: "Payout",
			now: !paid
				? "Points only: your rank goes on the leaderboard."
				: won
					? mine?.payoutSig || state.myOnchain?.payoutSig
						? `You won ${solLabel(prize ?? 0)} devnet SOL, sent to your wallet. Nothing to sign.`
						: `You won ${solLabel(prize ?? 0)} devnet SOL.`
					: settled && resultOnChain
						? "No prize this time. Prizes go only to paying players, ranked among themselves; house squads are never paid."
						: "80% of the pool goes to paying players, ranked among themselves (alone, you get the 80% back).",
			done: paid
				? won
					? Boolean(mine?.payoutSig)
					: settled && resultOnChain
				: settled,
			chain:
				paid && won
					? {
							text: "The program sends your prize straight to your wallet.",
							label: "Payout",
							signature: mine?.payoutSig ?? state.myOnchain?.payoutSig,
						}
					: undefined,
			action:
				paid && state.myOnchain?.joined && state.status === "ENDED" ? (
					<ClaimBox
						compact
						endsAt={endsAt}
						myOnchain={state.myOnchain}
						onchain={onchain}
						runId={runId}
						tickSeconds={tickSeconds}
					/>
				) : undefined,
		},
	];

	const current = stages.findIndex(({ done }) => !done);

	return (
		<section className="desk-panel mb-3">
			<h2 className="desk-head">
				<span>Your Sprint</span>
				<span>{onchain ? "On Solana devnet · test SOL" : "Points only"}</span>
			</h2>

			<ol className="grid sm:grid-cols-3 lg:grid-cols-6">
				{stages.map((stage, index) => {
					const isCurrent = index === current;
					const tone = stage.done
						? "text-accent"
						: isCurrent
							? "text-warn"
							: "text-mute";

					return (
						<li
							aria-current={isCurrent ? "step" : undefined}
							className={`border-line border-b px-3 py-2.5 sm:border-r ${
								stage.skipped
									? "opacity-60"
									: stage.done
										? "bg-accent/5"
										: isCurrent
											? "bg-warn/10 shadow-[inset_0_3px_var(--color-warn)]"
											: "opacity-60"
							}`}
							key={stage.label}
						>
							<p
								className={`font-mono text-[10px] font-semibold tracking-widest uppercase ${tone}`}
							>
								{stage.skipped ? "–" : stage.done ? "✓" : isCurrent ? "▶" : "○"}{" "}
								{index + 1}. {stage.label}
							</p>

							{isCurrent || stage.done ? (
								<p className="text-ink mt-1 text-[12px] leading-snug">
									{stage.now}
								</p>
							) : (
								<p className="text-dim mt-1 text-[11px] leading-snug">
									{stage.now}
								</p>
							)}

							{stage.action && (isCurrent || stage.done) ? (
								<div className="mt-2">{stage.action}</div>
							) : null}

							{stage.chain ? (
								<p className="text-dim border-line mt-1.5 border-t pt-1.5 text-[10px] leading-snug">
									<span className="text-mute font-mono uppercase">
										Solana ·{" "}
									</span>
									{stage.chain.text}{" "}
									{stage.chain.signature ? (
										<TxLink
											label={stage.chain.label}
											signature={stage.chain.signature}
										/>
									) : null}
								</p>
							) : null}
						</li>
					);
				})}
			</ol>
		</section>
	);
};

/** Above a Sprint's leaderboard: who the house squads are, and that they are not paid. */
export const HouseSquadsBanner = ({ paid }: { paid: boolean }) => (
	<p className="desk-panel text-dim mb-3 px-3 py-2 text-xs">
		<span className="text-ink font-semibold">
			House squads are labelled BOT.
		</span>{" "}
		They fill empty seats so the leaderboard moves; in a busy Sprint these seats
		are real players.
		{paid
			? " House squads are never paid: the prize pool goes only to players who paid in."
			: ""}
	</p>
);
