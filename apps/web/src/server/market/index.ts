import type { ICandle, IPoolCandidate, TRunTheme } from "@coinclash/packages";
import { env } from "~/env";
import {
	fetchBoardCandidates,
	fetchPoolCandles,
	fetchTop100,
} from "./coingecko";
import { simulatedCandidates, simulatedCandles } from "./simulated";

export type TMarketSource = "coingecko" | "simulated";

/** The source new Runs are created with. A Run keeps the source it was created with. */
export const defaultMarketSource = (): TMarketSource =>
	env.MARKET_DATA_SOURCE === "simulated" ? "simulated" : "coingecko";

interface ICacheEntry<T> {
	expiresAt: number;
	value: Promise<T>;
}

// Kept on globalThis so the cache survives hot reloads in development.
const globalForMarket = globalThis as unknown as {
	marketCache: Map<string, ICacheEntry<unknown>> | undefined;
};

const cache =
	globalForMarket.marketCache ?? new Map<string, ICacheEntry<unknown>>();

globalForMarket.marketCache = cache;

/** Runs `load` once per key until it expires; concurrent callers share the same request. */
const cached = <T>(
	key: string,
	ttlMs: number,
	load: () => Promise<T>,
	fresh = false,
): Promise<T> => {
	const now = Date.now();
	const hit = cache.get(key) as ICacheEntry<T> | undefined;

	if (!fresh && hit && hit.expiresAt > now) return hit.value;

	if (cache.size > 5000) {
		for (const [entryKey, entry] of cache) {
			if (entry.expiresAt <= now) cache.delete(entryKey);
		}
	}

	const value = load().catch((error) => {
		// A failed request should be retried next time, not remembered.
		cache.delete(key);
		throw error;
	});

	cache.set(key, { expiresAt: now + ttlMs, value });

	return value;
};

const MINUTE = 60_000;

/** Raw pools for a theme and the top-100 list, refreshed every five minutes. */
export const getBoardInputs = (
	source: TMarketSource,
	theme: TRunTheme,
): Promise<{
	candidates: IPoolCandidate[];
	top100Ids: Set<string>;
	majorSymbols: Set<string>;
}> => {
	if (source === "simulated") {
		return Promise.resolve({
			candidates: simulatedCandidates(new Date()),
			top100Ids: new Set<string>(),
			majorSymbols: new Set<string>(),
		});
	}

	return cached(`board-inputs:${theme}`, 5 * MINUTE, async () => {
		const [candidates, top100] = await Promise.all([
			fetchBoardCandidates(theme),
			cached("top100", 60 * MINUTE, fetchTop100),
		]);

		return {
			candidates,
			top100Ids: top100.ids,
			majorSymbols: top100.symbols,
		};
	});
};

/**
 * Candles for one pool. The key includes the end of the window, so a live Run
 * asks CoinGecko once per pool per tick however many people are watching, and
 * a finished window is fetched once.
 */
export const getPoolCandles = (
	source: TMarketSource,
	poolAddress: string,
	fromSec: number,
	toSec: number,
	tickSeconds: number,
	/** Skip the cache, for the final scoring of a Run once its last candle has settled. */
	fresh = false,
): Promise<ICandle[]> => {
	if (source === "simulated") {
		return Promise.resolve(
			simulatedCandles(poolAddress, fromSec, toSec, tickSeconds),
		);
	}

	// CoinGecko publishes a minute's candle a little after the minute closes,
	// so a window that ends in the last few ticks may still be missing its
	// newest candle. Keep those briefly, so live scores catch up within one
	// poll; older windows no longer change and keep the long cache.
	const recent = Date.now() / 1000 - toSec < 3 * tickSeconds;

	return cached(
		`candles:${poolAddress}:${tickSeconds}:${fromSec}:${toSec}`,
		recent ? 15_000 : 10 * MINUTE,
		() => fetchPoolCandles(poolAddress, fromSec, toSec, tickSeconds),
		fresh,
	);
};

/** Runs tasks a few at a time, to stay well inside the API rate limit. */
export const mapLimited = async <T, R>(
	items: readonly T[],
	limit: number,
	task: (item: T) => Promise<R>,
): Promise<R[]> => {
	const results: R[] = new Array(items.length);
	let next = 0;

	const worker = async () => {
		while (next < items.length) {
			const index = next++;
			results[index] = await task(items[index] as T);
		}
	};

	await Promise.all(
		Array.from({ length: Math.min(limit, items.length) }, worker),
	);

	return results;
};
