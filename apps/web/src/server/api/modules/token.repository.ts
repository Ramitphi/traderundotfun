import type { TTokenPagination, TTokens } from "@coinclash/packages";
import { tokensSchema } from "@coinclash/packages";
import z from "zod";
import { env } from "~/env";

export const solanaPriceSchema = z.object({
	solana: z.object({
		usd: z.number().positive(),
	}),
});

export type TSolanaPrice = z.infer<typeof solanaPriceSchema>;

export const fetchSolanaTokens = async (
	inputData: TTokenPagination,
): Promise<TTokens> => {
	const { cursor, limit } = inputData;

	const params = new URLSearchParams({
		vs_currency: "usd",
		category: "solana-ecosystem",
		page: String(cursor),
		per_page: String(limit),
	});

	try {
		const resp = await fetch(
			`${env.COINGECKO_API_URL}/coins/markets?${params.toString()}`,
			{
				headers: {
					"x-cg-pro-api-key": env.COINGECKO_API_KEY,
				},
			},
		);

		if (!resp.ok) {
			throw new Error(
				`Error in coingecko api ${env.COINGECKO_API_URL}: ${resp.status} `,
			);
		}

		const data = await resp.json();

		const parsedData = tokensSchema.parse(data);

		return parsedData;
	} catch (error) {
		console.log("error", error);

		throw error;
	}
};

export const fetchSolanaPrice = async () => {
	const resp = await fetch(
		`${env.COINGECKO_API_URL}/simple/price?ids=solana&vs_currencies=usd`,
		{
			headers: {
				"x-cg-pro-api-key": env.COINGECKO_API_KEY,
			},
		},
	);

	if (!resp.ok) {
		throw new Error("Error in Api");
	}

	const data = await resp.json();

	const parsedData = solanaPriceSchema.parse(data);

	return parsedData.solana.usd;
};

export const fetchTokensByIds = async (tokenIds: string[]) => {
	const searchParams = tokenIds.join(",");

	const params = new URLSearchParams({
		vs_currency: "usd",
		ids: searchParams,
	});

	const resp = await fetch(
		`${env.COINGECKO_API_URL}/coins/markets?${params.toString()}`,
		{
			headers: {
				"x-cg-pro-api-key": env.COINGECKO_API_KEY,
			},
		},
	);

	if (!resp.ok) {
		throw new Error(
			`Error in coingecko api ${env.COINGECKO_API_URL}: ${resp.status} `,
		);
	}

	const data = await resp.json();

	const parsedData = tokensSchema.parse(data);

	return parsedData;
};
