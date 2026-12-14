"use client";

import {
	heatBand,
	RUN_FORMAT_CONFIG,
	type TRunFormat,
} from "@coinclash/packages";
import { type ReactNode, useState } from "react";
import type { RouterOutputs } from "~/trpc/react";

export type TRunBoard = RouterOutputs["run"]["board"];
export type TBoardToken = TRunBoard["tokens"][number];
export type TRunState = RouterOutputs["run"]["state"];
export type TLiveState = NonNullable<TRunState["live"]>;
export type TLiveEntry = TLiveState["entries"][number];

export const signed = (value: number, digits = 1) =>
	`${value > 0 ? "+" : ""}${value.toFixed(digits)}`;

export const pointsColor = (value: number) =>
	value > 0 ? "text-up" : value < 0 ? "text-down" : "text-dim";

/** "15:48" or "09:45:12" from the parts of a countdown. */
export const clock = ({
	hours,
	minutes,
	seconds,
}: {
	hours: number;
	minutes: number;
	seconds: number;
}) =>
	[...(hours > 0 ? [hours] : []), minutes, seconds]
		.map((part) => String(part).padStart(2, "0"))
		.join(":");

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
	CALM: { text: "text-up", bar: "bg-up" },
	HOT: { text: "text-warn", bar: "bg-warn" },
	WILD: { text: "text-down", bar: "bg-down" },
} as const;

/** The bar fills one segment for every five heat. */
const HEAT_SEGMENTS = 8;

/** A token's heat cost: the number, a small bar and the band's name. */
export const HeatChip = ({ heat }: { heat: number }) => {
	const band = heatBand(heat);
	const style = HEAT_STYLES[band.value];
	const filled = Math.min(HEAT_SEGMENTS, Math.round(heat / 5));

	return (
		<span
			className={`inline-flex items-center gap-2 font-mono tabular-nums ${style.text}`}
			title={`${band.label}: costs ${heat} of your heat budget`}
		>
			<span className="w-5 text-right font-semibold">{heat}</span>

			<span aria-hidden="true" className="flex gap-px">
				{Array.from({ length: HEAT_SEGMENTS }, (_, index) => (
					<span
						className={`h-3 w-1 ${index < filled ? style.bar : "bg-edge"}`}
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed bar segments
						key={index}
					/>
				))}
			</span>

			<span className="text-[10px] tracking-wider uppercase">{band.label}</span>
		</span>
	);
};

export const TokenAvatar = ({
	token,
	size = 24,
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
			className="bg-raised shrink-0 rounded-full object-cover"
			height={size}
			loading="lazy"
			onError={() => setFailed(true)}
			src={token.imageUrl}
			style={{ width: size, height: size }}
			width={size}
		/>
	) : (
		<span
			aria-hidden="true"
			className="border-edge bg-raised text-dim flex shrink-0 items-center justify-center rounded-full border font-mono text-[8px] font-bold"
			style={{ width: size, height: size }}
		>
			{token.symbol.slice(0, 3).toUpperCase()}
		</span>
	);
};

export const RoleTag = ({ role }: { role: "NONE" | "CAPTAIN" | "SHORT" }) =>
	role === "NONE" ? null : (
		<span
			className={`desk-tag ${
				role === "CAPTAIN"
					? "border-accent bg-accent text-[#0a0d05]"
					: "text-short"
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

/** One labelled number in a run's header strip. */
export const Stat = ({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) => (
	<div className="border-line flex min-w-28 flex-col justify-center border-l px-4 py-2.5">
		<span className="desk-label">{label}</span>
		<span className="font-mono text-lg font-semibold tabular-nums">
			{children}
		</span>
	</div>
);

export const SimulatedBanner = ({ dataSource }: { dataSource: string }) =>
	dataSource === "simulated" ? (
		<p className="border-warn/40 bg-warn/10 text-warn mb-3 border px-3 py-2 text-xs">
			Simulated prices. This run uses made-up market data for local development,
			not CoinGecko.
		</p>
	) : null;
