"use client";

import { RUN_RULES } from "@coinclash/packages";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import { HeatChip, RoleTag } from "./runUi";

/**
 * What the floating card next to the Sprint button says. A Sprint is paid on
 * Solana devnet while on-chain Runs are on, and opens free when they are off
 * or Solana cannot be reached, so there is wording for both.
 */
export const SPRINT_CUE = {
	paid: {
		kicker: "New · Sprint · on Solana devnet",
		title: "A full on-chain Run in 12 minutes",
		body: "2 minutes to draft, then 10 of live scoring on real CoinGecko prices. Pay 0.01 devnet SOL (test money) to lock in; the program holds the pool and pays 80% to the paying players. House squads fill empty seats so ranks move, but they are never paid.",
		foot: "Play alone and still get 80% of your fee back",
	},
	free: {
		kicker: "New · Sprint",
		title: "A full Run in 12 minutes",
		body: "2 minutes to draft, then 10 minutes of live scoring on real CoinGecko prices. House squads fill the room, so ranks move from the first minute.",
		foot: "Free · no wait for the next Lobby",
	},
} as const;

const TOUR_KEY = "traderun.tour.v1";

/** Reads a "seen" flag; treats a blocked localStorage as already seen. */
const seen = (key: string) => {
	try {
		return window.localStorage.getItem(key) === "1";
	} catch {
		return true;
	}
};

const markSeen = (key: string) => {
	try {
		window.localStorage.setItem(key, "1");
	} catch {
		// Private mode: the card simply shows again next time.
	}
};

/** Opens the welcome tour on a visitor's first visit, and on demand after. */
export const useWelcomeTour = () => {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!seen(TOUR_KEY)) setOpen(true);
	}, []);

	const close = useCallback(() => {
		markSeen(TOUR_KEY);
		setOpen(false);
	}, []);

	return { open, show: () => setOpen(true), close };
};

/** A made-up squad, so the cards never pass off example numbers as market data. */
const EXAMPLE_SQUAD = [
	{ symbol: "MOTH", heat: 34 },
	{ symbol: "KOI", heat: 22 },
	{ symbol: "FERN", heat: 18 },
	{ symbol: "ZAP", heat: 14 },
	{ symbol: "OWL", heat: 9 },
] as const;

const exampleHeat = EXAMPLE_SQUAD.reduce((sum, { heat }) => sum + heat, 0);

const Avatar = ({ symbol }: { symbol: string }) => (
	<span
		aria-hidden="true"
		className="border-edge bg-raised text-dim flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[8px] font-bold"
	>
		{symbol.slice(0, 3)}
	</span>
);

const Example = ({ children }: { children: ReactNode }) => (
	<div className="border-line bg-page/60 relative mt-4 border p-3">
		<span className="desk-label bg-panel absolute -top-2 left-2 px-1">
			Example
		</span>
		{children}
	</div>
);

const DraftVisual = () => (
	<Example>
		<ul className="flex flex-col gap-1.5">
			{EXAMPLE_SQUAD.map(({ symbol, heat }, index) => (
				<li
					className="tour-pop flex items-center gap-2.5"
					key={symbol}
					style={{ animationDelay: `${index * 90}ms` }}
				>
					<Avatar symbol={symbol} />
					<span className="flex-1 font-mono font-semibold">{symbol}</span>
					<HeatChip heat={heat} />
				</li>
			))}
		</ul>

		<div className="mt-3">
			<div className="flex justify-between font-mono text-[11px]">
				<span className="text-dim">Heat used</span>
				<span className="text-accent font-semibold">
					{exampleHeat} / {RUN_RULES.heatBudget}
				</span>
			</div>
			<span aria-hidden="true" className="bg-edge mt-1 block h-1.5">
				<span
					className="tour-fill bg-accent block h-full"
					style={{ width: `${exampleHeat}%` }}
				/>
			</span>
		</div>
	</Example>
);

// Passed as values: a literal role="…" reads to the linter as an ARIA role.
const CAPTAIN = "CAPTAIN" as const;
const SHORT = "SHORT" as const;

const RolesVisual = () => (
	<Example>
		<div className="flex flex-col gap-2.5">
			<div className="flex items-center gap-2.5">
				<Avatar symbol="MOTH" />
				<span className="font-mono font-semibold">MOTH</span>
				<RoleTag role={CAPTAIN} />
				<span className="text-dim ml-auto font-mono text-xs">
					+20 → <b className="text-up">+40</b>
				</span>
			</div>
			<div className="flex items-center gap-2.5">
				<Avatar symbol="OWL" />
				<span className="font-mono font-semibold">OWL</span>
				<RoleTag role={SHORT} />
				<span className="text-dim ml-auto font-mono text-xs">
					−15 → <b className="text-up">+15</b>
				</span>
			</div>
		</div>
		<p className="text-mute mt-3 text-[11px]">
			Your Captain is the token you trust most. Your Short is the one you expect
			to lag.
		</p>
	</Example>
);

const BOARD_ROWS = [
	{ symbol: "MOTH", move: 5, points: 30 },
	{ symbol: "KOI", move: 2, points: 0 },
	{ symbol: "FERN", move: -1, points: -30 },
] as const;

const BoardVisual = () => (
	<Example>
		<p className="font-mono text-[11px]">
			<span className="text-dim">Board average this minute:</span>{" "}
			<b className="text-ink">+2%</b>
		</p>
		<ul className="mt-2 flex flex-col gap-1.5">
			{BOARD_ROWS.map(({ symbol, move, points }) => (
				<li
					className="flex items-center gap-2.5 font-mono text-xs"
					key={symbol}
				>
					<Avatar symbol={symbol} />
					<span className="w-12 font-semibold">{symbol}</span>
					<span className="text-dim w-10 text-right">
						{move > 0 ? "+" : ""}
						{move}%
					</span>
					<span className="text-mute">→</span>
					<b
						className={
							points > 0 ? "text-up" : points < 0 ? "text-down" : "text-dim"
						}
					>
						{points > 0 ? "+" : ""}
						{points} pts
					</b>
				</li>
			))}
		</ul>
		<p className="text-mute mt-3 text-[11px]">
			Points = 10 × (token move − board average). FERN fell only 1%, but it
			trailed the board by 3%, so it scores −30.
		</p>
	</Example>
);

const RANK_ROWS = [
	{ rank: 1, name: "Your squad", points: 142, move: "up", house: false },
	{ rank: 2, name: "Chart Wizard", points: 128, move: "down", house: true },
	{ rank: 3, name: "anon_7f3", points: 97, move: "up", house: false },
	{ rank: 4, name: "Degen Dan", points: 61, move: "down", house: true },
] as const;

const LeaderboardVisual = () => (
	<Example>
		<ol className="flex flex-col">
			{RANK_ROWS.map(({ rank, name, points, move, house }, index) => (
				<li
					className={`tour-pop border-line flex items-center gap-2.5 border-b py-1.5 font-mono text-xs last:border-b-0 ${name === "Your squad" ? "text-accent" : ""}`}
					key={name}
					style={{ animationDelay: `${index * 110}ms` }}
				>
					<span className="w-4 text-right font-semibold">{rank}</span>
					<span
						className={`tour-blink w-3 ${move === "up" ? "text-up" : "text-down"}`}
					>
						{move === "up" ? "▲" : "▼"}
					</span>
					<span className="flex-1 truncate font-semibold">{name}</span>
					{name === "Your squad" ? <span className="desk-tag">You</span> : null}
					{house ? <span className="desk-tag text-mute">Bot</span> : null}
					<span className="w-10 text-right tabular-nums">{points}</span>
				</li>
			))}
		</ol>
		<p className="text-mute mt-3 text-[11px]">
			Bot rows are house squads run by traderun.fun to fill the room. They are
			not real players, and they never take a prize.
		</p>
	</Example>
);

type TTourActions = {
	onTimeMachine: () => void;
	onSprint: () => void;
	busy: boolean;
	/** Whether a Sprint opens paid on Solana devnet right now. */
	sprintPaid: boolean;
};

const StartVisual = ({
	onTimeMachine,
	onSprint,
	busy,
	sprintPaid,
}: TTourActions) => (
	<div className="mt-4 grid gap-2.5 sm:grid-cols-2">
		<button
			className="border-accent bg-accent/10 hover:bg-accent/15 flex cursor-pointer flex-col items-start gap-1 border p-3 text-left transition-colors disabled:cursor-wait"
			disabled={busy}
			onClick={onSprint}
			type="button"
		>
			<span className="text-accent font-mono text-[10px] font-semibold tracking-widest uppercase">
				{sprintPaid ? "On-chain · 0.01 devnet SOL" : "Live · bell in 2 min"}
			</span>
			<span className="font-bold">▶ Sprint</span>
			<span className="text-dim text-xs">
				{sprintPaid
					? "Bell in 2 minutes, 10 of live scoring. 80% of the pool goes to the paying players."
					: "10 minutes of live scoring against a full room."}
			</span>
		</button>
		<button
			className="border-edge hover:border-accent flex cursor-pointer flex-col items-start gap-1 border p-3 text-left transition-colors disabled:cursor-wait"
			disabled={busy}
			onClick={onTimeMachine}
			type="button"
		>
			<span className="text-dim font-mono text-[10px] font-semibold tracking-widest uppercase">
				No wallet · 60 seconds
			</span>
			<span className="font-semibold">▶ Time Machine</span>
			<span className="text-dim text-xs">
				Practice first: replay a hidden past hour, no wallet needed.
			</span>
		</button>
	</div>
);

const CARDS = [
	{
		title: `Pick ${RUN_RULES.squadSize} tokens`,
		body: `Every token has a heat cost. Hot tokens move more and cost more. Keep your squad under ${RUN_RULES.heatBudget} heat.`,
		Visual: DraftVisual,
	},
	{
		title: "Name a Captain and a Short",
		body: "Your Captain scores double. Your Short scores in reverse: you gain when it falls behind the rest.",
		Visual: RolesVisual,
	},
	{
		title: "Beat the board, not the market",
		body: "Each minute, every token is scored against the average of the whole board. The market can fall and you can still win.",
		Visual: BoardVisual,
	},
	{
		title: "Watch the ranks move live",
		body: "Scores update while the Run plays. Make two moves along the way: one Take Profit and one Swap.",
		Visual: LeaderboardVisual,
	},
	{
		title: "Ready? Pick a way in",
		body: "Jump into a live room now, or practise first with no wallet. Lobbies open every 30 minutes too.",
		Visual: null,
	},
] as const;

/** A five-card walkthrough shown on a first visit, and from the "tour" link after. */
export const WelcomeTour = ({
	onClose,
	...actions
}: TTourActions & { onClose: () => void }) => {
	const [step, setStep] = useState(0);
	const card = CARDS[step];
	const last = step === CARDS.length - 1;

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
			if (event.key === "ArrowRight")
				setStep((current) => Math.min(CARDS.length - 1, current + 1));
			if (event.key === "ArrowLeft")
				setStep((current) => Math.max(0, current - 1));
		};

		window.addEventListener("keydown", onKey);

		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);

	if (!card) return null;

	return (
		<div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-3 sm:items-center sm:p-4">
			<dialog
				aria-labelledby="tour-title"
				className="desk-panel text-ink relative m-0 max-h-[92dvh] w-full max-w-md overflow-y-auto p-5"
				open
			>
				<div className="flex items-center justify-between">
					<span className="text-accent font-mono text-[10px] font-semibold tracking-[0.12em] uppercase">
						How to play · {step + 1} of {CARDS.length}
					</span>
					<button
						className="text-mute hover:text-ink cursor-pointer font-mono text-[11px] tracking-wider uppercase"
						onClick={onClose}
						type="button"
					>
						Skip
					</button>
				</div>

				<div className="tour-card" key={step}>
					<h2
						className="mt-2 text-xl font-semibold tracking-tight"
						id="tour-title"
					>
						{card.title}
					</h2>
					<p className="text-dim mt-1.5 leading-relaxed">{card.body}</p>

					{card.Visual ? <card.Visual /> : <StartVisual {...actions} />}
				</div>

				<div className="mt-5 flex items-center justify-between gap-3">
					<div className="flex gap-1.5">
						{CARDS.map(({ title }, index) => (
							<button
								aria-label={`Card ${index + 1}: ${title}`}
								className={`h-1.5 cursor-pointer transition-all ${index === step ? "bg-accent w-5" : "bg-edge hover:bg-dim w-1.5"}`}
								key={title}
								onClick={() => setStep(index)}
								type="button"
							/>
						))}
					</div>

					<div className="flex gap-2">
						{step > 0 ? (
							<button
								className="desk-btn"
								onClick={() => setStep(step - 1)}
								type="button"
							>
								Back
							</button>
						) : null}
						<button
							className="desk-btn desk-btn-primary"
							onClick={() => (last ? onClose() : setStep(step + 1))}
							type="button"
						>
							{last ? "Browse the Lobbies" : "Next →"}
						</button>
					</div>
				</div>
			</dialog>
		</div>
	);
};

/**
 * A small bobbing "New" badge on the Sprint card. Hovering it, or tapping it
 * on a phone, opens a card that says what a Sprint is.
 */
export const SprintCue = ({ paid }: { paid: boolean }) => {
	const cue = paid ? SPRINT_CUE.paid : SPRINT_CUE.free;

	return (
		<div className="group absolute -top-3 right-2 z-20">
			<button
				aria-describedby="sprint-cue"
				className="cue-float border-warn bg-raised text-warn flex cursor-help items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest uppercase shadow-[0_6px_18px_rgba(0,0,0,0.5)]"
				type="button"
			>
				<span className="bg-warn size-1.5 animate-pulse rounded-full" />
				New · what's this?
			</button>

			<div
				className="invisible absolute top-full right-0 mt-2 w-72 translate-y-1 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
				id="sprint-cue"
				role="tooltip"
			>
				<div className="border-warn/70 bg-raised relative border p-3 shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
					<span
						aria-hidden="true"
						className="border-warn/70 bg-raised absolute -top-[5px] right-6 size-2.5 rotate-45 border-t border-l"
					/>
					<p className="text-warn font-mono text-[10px] font-semibold tracking-widest uppercase">
						{cue.kicker}
					</p>
					<p className="mt-1 font-semibold">{cue.title}</p>
					<p className="text-dim mt-1 text-xs leading-relaxed">{cue.body}</p>
					<p className="text-mute mt-1.5 font-mono text-[10px] tracking-wider uppercase">
						{cue.foot}
					</p>
				</div>
			</div>
		</div>
	);
};
