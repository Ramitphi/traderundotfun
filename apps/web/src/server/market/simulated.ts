import type { ICandle, IPoolCandidate } from "@coinclash/packages";

/**
 * A made-up market for local development without a CoinGecko key. Everything
 * is derived from the token's name and the minute, so every request sees the
 * same prices. Never used unless MARKET_DATA_SOURCE=simulated.
 */

const NAMES = [
	"ALFA",
	"BRAVO",
	"CHARLI",
	"DELTA",
	"ECHO",
	"FOXTRT",
	"GOLF",
	"HOTEL",
	"INDIA",
	"JULIET",
	"KILO",
	"LIMA",
	"MIKE",
	"NOVMBR",
	"OSCAR",
	"PAPA",
	"QUEBEC",
	"ROMEO",
	"SIERRA",
	"TANGO",
	"UNIFRM",
	"VICTOR",
	"WHISKY",
	"XRAY",
	"YANKEE",
	"ZULU",
	"AMBER",
	"BASALT",
];

const hash = (text: string) => {
	let state = 2166136261;

	for (let index = 0; index < text.length; index++) {
		state ^= text.charCodeAt(index);
		state = Math.imul(state, 16777619);
	}

	return state >>> 0;
};

/** A repeatable number from 0 to 1 for a piece of text. */
const unit = (text: string) => hash(text) / 4294967296;

/** How jumpy a simulated token is: per-minute moves of roughly this many percent. */
const volatilityOf = (pool: string) => 0.15 + unit(`${pool}:vol`) * 1.6;

const minuteReturn = (pool: string, minute: number) => {
	const noise = unit(`${pool}:${minute}`) + unit(`${pool}:${minute}:b`) - 1;

	// The occasional big candle, so pumps and dumps show up in the feed.
	const spike = unit(`${pool}:${minute}:s`) > 0.985 ? (noise > 0 ? 6 : -6) : 0;

	return (noise * volatilityOf(pool) * 1.8 + spike) / 100;
};

export const simulatedCandidates = (now: Date): IPoolCandidate[] =>
	NAMES.map((symbol, index) => {
		const pool = `sim-pool-${symbol}`;
		const volatility = volatilityOf(pool);
		const isNew = index % 5 === 0;
		const liquidityUsd = 60_000 + unit(`${pool}:liq`) * 1_500_000;
		const uniqueTraders1h = 150 + Math.floor(unit(`${pool}:traders`) * 600);
		const direction = unit(`${pool}:dir`) > 0.5 ? 1 : -1;

		return {
			source: isNew ? "NEW" : index % 3 === 0 ? "MOVER" : "TRENDING",
			tokenAddress: `sim-token-${symbol}`,
			poolAddress: pool,
			symbol,
			name: `${symbol} (simulated)`,
			imageUrl: null,
			coinGeckoId: null,
			quoteSymbol: "SOL",
			dex: "simulated",
			priceUsd: 0.0001 + unit(`${pool}:price`) * 2,
			liquidityUsd,
			fdvUsd: liquidityUsd * (5 + unit(`${pool}:fdv`) * 30),
			volume24hUsd: 150_000 + unit(`${pool}:volume`) * 3_000_000,
			change1hPct: (unit(`${pool}:h1`) - 0.5) * volatility * 20,
			change6hPct: direction * (2 + unit(`${pool}:h6`) * volatility * 30),
			change24hPct: direction * (3 + unit(`${pool}:h24`) * volatility * 60),
			tx1h: uniqueTraders1h * 3,
			uniqueTraders1h,
			poolCreatedAt: new Date(
				now.getTime() - (isNew ? 60 : 400 + index * 90) * 3_600_000,
			),
		};
	});

export const simulatedCandles = (
	poolAddress: string,
	fromSec: number,
	toSec: number,
	tickSeconds: number,
): ICandle[] => {
	const candles: ICandle[] = [];

	const first = Math.floor(fromSec / tickSeconds) * tickSeconds - tickSeconds;

	let price = 1;

	for (let t = first; t + tickSeconds <= toSec; t += tickSeconds) {
		for (let minute = t / 60; minute < (t + tickSeconds) / 60; minute++) {
			price *= 1 + minuteReturn(poolAddress, minute);
		}

		candles.push({ t, c: price });
	}

	return candles;
};
