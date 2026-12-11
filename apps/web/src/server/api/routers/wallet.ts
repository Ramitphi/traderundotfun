import { isAddress } from "@solana/kit";
import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getWalletBalance } from "../../solana/wallet";

export const walletRouter = createTRPCRouter({
	getBalance: publicProcedure
		.input(
			z.object({
				walletAddress: z
					.string()
					.refine(isAddress, { message: "Incorrect Solana wallet address" }),
			}),
		)
		.query(async ({ input }) => {
			const { walletAddress } = input;
			return await getWalletBalance(walletAddress);
		}),
});
