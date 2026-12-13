import { searchTokensSchema } from "@coinclash/packages";
import { env } from "~/env";
import { fetchSolanaTokens } from "./token.repository";

export const fetchSearchTokens = async (search: string) => {
	const params = new URLSearchParams({
		query: search,
	});

	try {
		const resp = await fetch(
			`${env.COINGECKO_API_URL}/search?${params.toString()}`,
			{
				headers: {
					"x-cg-pro-api-key": env.COINGECKO_API_KEY,
				},
			},
		);

		if (!resp.ok) {
			throw new Error(
				`Failed to search tokens from CoinGecko. Status: ${resp.status}`,
			);
		}

		const data = await resp.json();

		const parsedData = searchTokensSchema.parse(data);

		return parsedData.coins;
	} catch (error) {
		console.log(error);

		throw error;
	}
};

export const fetchSolanaTokenIds = async (): Promise<Set<string>> => {
	const solIds = new Set<string>();

	let cursor = 1;
	const limit = 250;

	while (true) {
		const solTokens = await fetchSolanaTokens({ cursor, limit });

		for (const { id } of solTokens) {
			solIds.add(id);
		}

		if (solTokens.length < limit) break;

		cursor++;
	}

	return solIds;
};

const CACHE_TTL = 15 * 60 * 1000;

let cachedSolanaIds: Set<string> | null = null;
let cacheExpiresAt = 0;

export const getCachedSolanaTokenIds = async (): Promise<Set<string>> => {
	if (cachedSolanaIds && Date.now() < cacheExpiresAt) {
		return cachedSolanaIds;
	}

	const solanaIds = await fetchSolanaTokenIds();

	cachedSolanaIds = solanaIds;
	cacheExpiresAt = Date.now() + CACHE_TTL;

	return cachedSolanaIds;
};
