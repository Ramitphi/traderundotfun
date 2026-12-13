"use client";

import {
	heatBand,
	RUN_FORMAT_CONFIG,
	type TRunFormat,
} from "@coinclash/packages";
import { useState } from "react";
import type { RouterOutputs } from "~/trpc/react";

export type TRunBoard = RouterOutputs["run"]["board"];
export type TBoardToken = TRunBoard["tokens"][number];
export type TRunState = RouterOutputs["run"]["state"];
export type TLiveState = NonNullable<TRunState["live"]>;
export type TLiveEntry = TLiveState["entries"][number];

export const signed = (value: number, digits = 1) =>
	`${value > 0 ? "+" : ""}${value.toFixed(digits)}`;

export const pointsColor = (value: number) =>
	value > 0 ? "text-lime-400" : value < 0 ? "text-red-400" : "text-zinc-400";

export const compactUsd = (value: number | null) =>
	value === null
		? "—"
		: new Intl.NumberFormat("en-US", {
				notation: "compact",
				style: "currency",
				currency: "USD",
				maximumFractionDigits: 1,
			}).format(value);

/** "3h", "2d" or "8mo": how long a token's pool has existed. */
export const ageLabel = (createdAt: Date) => {
	const hours = (Date.now() - createdAt.getTime()) / 3_600_000;

	if (hours < 48) return `${Math.max(1, Math.round(hours))}h`;
	if (hours < 24 * 60) return `${Math.round(hours / 24)}d`;

	return `${Math.round(hours / (24 * 30))}mo`;
};

export const formatLabel = (format: TRunFormat) =>
	RUN_FORMAT_CONFIG[format].label;

const HEAT_STYLES = {
	CALM: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
	HOT: "border-amber-400/30 bg-amber-400/10 text-amber-300",
	WILD: "border-red-400/30 bg-red-400/10 text-red-300",
} as const;

export const HeatChip = ({ heat }: { heat: number }) => {
	const band = heatBand(heat);

	return (
		<span
			className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold tabular-nums ${HEAT_STYLES[band.value]}`}
			title={`${band.label}: costs ${heat} of your heat budget`}
		>
			{heat}
			<span className="text-[10px] font-medium opacity-80">{band.label}</span>
		</span>
	);
};

export const TokenAvatar = ({
	token,
	size = 32,
}: {
	token: Pick<TBoardToken, "symbol" | "imageUrl">;
	size?: number;
}) => {
	// Long-tail token images go missing often; fall back to the symbol.
	const [failed, setFailed] = useState(false);

	return token.imageUrl && !failed ? (
		// Token images come from many hosts, so a plain image tag is used here.
		// biome-ignore lint/performance/noImgElement: arbitrary remote hosts
		<img
			alt=""
			className="shrink-0 rounded-full bg-zinc-800 object-cover"
			height={size}
			loading="lazy"
			onError={() => setFailed(true)}
			src={token.imageUrl}
			style={{ width: size, height: size }}
			width={size}
		/>
	) : (
		<span
			className="flex shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-lime-400"
			style={{ width: size, height: size }}
		>
			{token.symbol.slice(0, 3).toUpperCase()}
		</span>
	);
};

export const RoleTag = ({ role }: { role: "NONE" | "CAPTAIN" | "SHORT" }) =>
	role === "NONE" ? null : (
		<span
			className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
				role === "CAPTAIN"
					? "bg-lime-400 text-zinc-950"
					: "bg-fuchsia-500/20 text-fuchsia-300"
			}`}
			title={
				role === "CAPTAIN"
					? "Captain: scores double"
					: "Short: scores in reverse, you gain when it falls behind the board"
			}
		>
			{role === "CAPTAIN" ? "Captain ×2" : "Short"}
		</span>
	);

export const SimulatedBanner = ({ dataSource }: { dataSource: string }) =>
	dataSource === "simulated" ? (
		<p className="mb-4 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs text-amber-200">
			Simulated prices. This run uses made-up market data for local development,
			not CoinGecko.
		</p>
	) : null;
