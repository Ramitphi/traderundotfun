import {
	BOARD_RULES,
	type ICandle,
	type IPoolCandidate,
	type TRunTokenSource,
} from "@coinclash/packages";
import z from "zod";
import { env } from "~/env";

const NETWORK = "solana";

const numeric = z
	.union([z.string(), z.number(), z.null(), z.undefined()])
	.transform((value) => {
		const parsed = Number(value ?? 0);
		return Number.isFinite(parsed) ? parsed : 0;
	});

const txWindowSchema = z
	.object({
		buys: numeric,
		sells: numeric,
		unique_traders: numeric.optional(),
		buyers: numeric.optional(),
		sellers: numeric.optional(),
	})
	.passthrough();

const relationshipSchema = z.object({
	data: z.object({ id: z.string() }),
});

const poolSchema = z.object({
	attributes: z
		.object({
			address: z.string(),
			base_token_price_usd: numeric,
			pool_created_at: z.string().nullable().optional(),
			fdv_usd: z.union([z.string(), z.number()]).nullable().optional(),
			reserve_in_usd: numeric,
			price_change_percentage: z
				.object({ h1: numeric, h6: numeric, h24: numeric })
				.passthrough(),
			transactions: z.object({ h1: txWindowSchema }).passthrough(),
			volume_usd: z.object({ h24: numeric }).passthrough(),
		})
		.passthrough(),
	relationships: z
		.object({
			base_token: relationshipSchema,
			quote_token: relationshipSchema,
			dex: relationshipSchema.optional(),
		})
		.passthrough(),
});

const includedTokenSchema = z.object({
	id: z.string(),
	type: z.string(),
	attributes: z
		.object({
			address: z.string().optional(),
			name: z.string().nullable().optional(),
			symbol: z.string().nullable().optional(),
			image_url: z.string().nullable().optional(),
			coingecko_coin_id: z.string().nullable().optional(),
		})
		.passthrough(),
});

const poolsResponseSchema = z.object({
	data: z.array(z.unknown()),
	included: z.array(z.unknown()).optional(),
});

const ohlcvResponseSchema = z.object({
	data: z.object({
		attributes: z.object({
			ohlcv_list: z.array(z.array(z.number().nullable())),
		}),
	}),
});

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** One GET against the CoinGecko API, retried once when rate limited. */
const cgGet = async (path: string, params: Record<string, string | number>) => {
	const query = new URLSearchParams(
		Object.entries(params).map(([key, value]) => [key, String(value)]),
	);

	const url = `${env.COINGECKO_API_URL}${path}?${query.toString()}`;

	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			headers: { "x-cg-pro-api-key": env.COINGECKO_API_KEY },
			cache: "no-store",
		});

		if (response.status === 429 && attempt < 2) {
			await sleep(1500 * (attempt + 1));
			continue;
		}

		if (!response.ok) {
			throw new Error(`CoinGecko ${path} failed with ${response.status}`);
		}

		return (await response.json()) as unknown;
	}
};

/** Turns a pools response into candidates, skipping any pool that does not parse. */
const parsePools = (
	json: unknown,
	source: TRunTokenSource,
): IPoolCandidate[] => {
	const { data, included = [] } = poolsResponseSchema.parse(json);

	const tokens = new Map<
		string,
		z.infer<typeof includedTokenSchema>["attributes"]
	>();

	for (const item of included) {
		const parsed = includedTokenSchema.safeParse(item);

		if (parsed.success && parsed.data.type === "token") {
			tokens.set(parsed.data.id, parsed.data.attributes);
		}
	}

	const candidates: IPoolCandidate[] = [];

	for (const item of data) {
		const parsed = poolSchema.safeParse(item);

		if (!parsed.success) continue;

		const { attributes, relationships } = parsed.data;

		const base = tokens.get(relationships.base_token.data.id);
		const quote = tokens.get(relationships.quote_token.data.id);

		if (!base?.address || !base.symbol || !attributes.pool_created_at) continue;

		const { h1 } = attributes.transactions;
		const tx1h = h1.buys + h1.sells;

		const image = base.image_url;

		candidates.push({
			source,
			tokenAddress: base.address,
			poolAddress: attributes.address,
			symbol: base.symbol,
			name: base.name ?? base.symbol,
			imageUrl:
				image?.startsWith("http") && !image.includes("missing") ? image : null,
			coinGeckoId: base.coingecko_coin_id ?? null,
			quoteSymbol: quote?.symbol ?? "",
			dex: relationships.dex?.data.id ?? null,
			priceUsd: attributes.base_token_price_usd,
			liquidityUsd: attributes.reserve_in_usd,
			fdvUsd:
				attributes.fdv_usd === null || attributes.fdv_usd === undefined
					? null
					: Number(attributes.fdv_usd),
			volume24hUsd: attributes.volume_usd.h24,
			change1hPct: attributes.price_change_percentage.h1,
			change6hPct: attributes.price_change_percentage.h6,
			change24hPct: attributes.price_change_percentage.h24,
			tx1h,
			uniqueTraders1h: h1.unique_traders ?? 0,
			poolCreatedAt: new Date(attributes.pool_created_at),
		});
	}

	return candidates;
};

const BASE_FILTER = {
	networks: NETWORK,
	include: "base_token,quote_token,dex",
	reserve_in_usd_min: BOARD_RULES.minLiquidityUsd,
	h24_volume_usd_min: BOARD_RULES.minVolume24hUsd,
	fdv_usd_max: BOARD_RULES.maxFdvUsd,
	tx_count_min: 50,
	tx_count_duration: "1h",
	// No `checks` here: the honeypot check has no data for Solana, and the trust
	// score check removes two thirds of real long-tail tokens. The board builder
	// applies its own safety rules instead.
};

const filterPools = (
	source: TRunTokenSource,
	params: Record<string, string | number>,
	page: number,
) =>
	cgGet("/onchain/pools/megafilter", { ...BASE_FILTER, ...params, page })
		.then((json) => parsePools(json, source))
		.catch((error) => {
			console.error(`[coingecko] ${source} page ${page}`, error);
			return [] as IPoolCandidate[];
		});

/**
 * Raw pools for a board, in ranked order within each source: what is trending,
 * what launched in the last three days, and what moved most in six hours.
 */
export const fetchBoardCandidates = async (): Promise<IPoolCandidate[]> => {
	const established = {
		pool_created_hour_min: BOARD_RULES.newTokenMaxAgeHours,
	};

	const groups = await Promise.all([
		...[1, 2, 3, 4, 5].map((page) =>
			filterPools("TRENDING", { ...established, sort: "h6_trending" }, page),
		),
		...[1, 2, 3].map((page) =>
			filterPools(
				"NEW",
				{
					pool_created_hour_min: BOARD_RULES.minPoolAgeHours,
					pool_created_hour_max: BOARD_RULES.newTokenMaxAgeHours,
					sort: "h24_volume_usd_desc",
				},
				page,
			),
		),
		...[1, 2].map((page) =>
			filterPools(
				"MOVER",
				{ ...established, sort: "h6_price_change_percentage_desc" },
				page,
			),
		),
		...[1, 2].map((page) =>
			filterPools("MOVER", { ...established, sort: "h24_tx_count_desc" }, page),
		),
	]);

	return groups.flat();
};

/** CoinGecko ids of the 100 largest coins: the board starts after these. */
export const fetchTop100Ids = async (): Promise<Set<string>> => {
	const json = await cgGet("/coins/markets", {
		vs_currency: "usd",
		order: "market_cap_desc",
		per_page: 100,
		page: 1,
	});

	const coins = z.array(z.object({ id: z.string() }).passthrough()).parse(json);

	return new Set(coins.map(({ id }) => id));
};

/** Closing prices for one pool between two moments, oldest first. */
export const fetchPoolCandles = async (
	poolAddress: string,
	fromSec: number,
	toSec: number,
	tickSeconds: number,
): Promise<ICandle[]> => {
	const count = Math.ceil((toSec - fromSec) / tickSeconds) + 2;

	const json = await cgGet(
		`/onchain/networks/${NETWORK}/pools/${poolAddress}/ohlcv/minute`,
		{
			aggregate: Math.max(1, Math.round(tickSeconds / 60)),
			before_timestamp: toSec,
			limit: Math.min(1000, Math.max(1, count)),
			currency: "usd",
			token: "base",
		},
	);

	const { ohlcv_list } = ohlcvResponseSchema.parse(json).data.attributes;

	const candles: ICandle[] = [];

	for (const row of ohlcv_list) {
		const [t, , , , c] = row;

		if (
			typeof t === "number" &&
			typeof c === "number" &&
			t >= fromSec - tickSeconds
		) {
			candles.push({ t, c });
		}
	}

	return candles.sort((a, b) => a.t - b.t);
};
