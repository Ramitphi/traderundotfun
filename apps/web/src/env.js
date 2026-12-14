import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
	/**
	 * Specify your server-side environment variables schema here. This way you can ensure the app
	 * isn't built with invalid env vars.
	 */
	server: {
		PAYMENT_QUOTE_SECRET: z.string(),
		TREASURY_WALLET_ADDRESS: z.string(),
		SOLANA_WSS_RPC_URL: z.string().url(),
		SOLANA_RPC_URL: z.string().url(),
		PRIVY_APP_SECRET: z.string(),
		COINGECKO_API_URL: z.string().url(),
		COINGECKO_API_KEY: z.string(),
		DATABASE_URL: z.string().url(),
		// "simulated" plays Runs on made-up prices, for local development without an API key.
		MARKET_DATA_SOURCE: z.enum(["coingecko", "simulated"]).default("coingecko"),
		// On-chain Runs (Solana devnet). All optional: without the program id and
		// the house key the game runs fully off-chain, exactly as before.
		ONCHAIN_PROGRAM_ID: z.string().optional(),
		/** The house wallet's secret key: a solana-keygen JSON array or base58. */
		ONCHAIN_HOUSE_SECRET: z.string().optional(),
		/** Defaults to SOLANA_RPC_URL. */
		ONCHAIN_RPC_URL: z.string().url().optional(),
		NODE_ENV: z
			.enum(["development", "test", "production"])
			.default("development"),
	},

	/**
	 * Specify your client-side environment variables schema here. This way you can ensure the app
	 * isn't built with invalid env vars. To expose them to the client, prefix them with
	 * `NEXT_PUBLIC_`.
	 */
	client: {
		NEXT_PUBLIC_PRIVY_APP_ID: z.string(),
	},

	/**
	 * You can't destruct `process.env` as a regular object in the Next.js edge runtimes (e.g.
	 * middlewares) or client-side so we need to destruct manually.
	 */
	runtimeEnv: {
		PAYMENT_QUOTE_SECRET: process.env.PAYMENT_QUOTE_SECRET,
		TREASURY_WALLET_ADDRESS: process.env.TREASURY_WALLET_ADDRESS,
		SOLANA_WSS_RPC_URL: process.env.SOLANA_WSS_RPC_URL,
		SOLANA_RPC_URL: process.env.SOLANA_RPC_URL,
		PRIVY_APP_SECRET: process.env.PRIVY_APP_SECRET,
		NEXT_PUBLIC_PRIVY_APP_ID: process.env.NEXT_PUBLIC_PRIVY_APP_ID,
		COINGECKO_API_URL: process.env.COINGECKO_API_URL,
		COINGECKO_API_KEY: process.env.COINGECKO_API_KEY,
		DATABASE_URL: process.env.DATABASE_URL,
		MARKET_DATA_SOURCE: process.env.MARKET_DATA_SOURCE,
		ONCHAIN_PROGRAM_ID: process.env.ONCHAIN_PROGRAM_ID,
		ONCHAIN_HOUSE_SECRET: process.env.ONCHAIN_HOUSE_SECRET,
		ONCHAIN_RPC_URL: process.env.ONCHAIN_RPC_URL,
		NODE_ENV: process.env.NODE_ENV,
		// NEXT_PUBLIC_CLIENTVAR: process.env.NEXT_PUBLIC_CLIENTVAR,
	},
	/**
	 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially
	 * useful for Docker builds.
	 */
	skipValidation: !!process.env.SKIP_ENV_VALIDATION,
	/**
	 * Makes it so that empty strings are treated as undefined. `SOME_VAR: z.string()` and
	 * `SOME_VAR=''` will throw an error.
	 */
	emptyStringAsUndefined: true,
});
