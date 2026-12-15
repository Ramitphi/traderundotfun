import { isAddress } from "@solana/kit";
import z from "zod";
import {
	createTRPCRouter,
	protectedProcedure,
	publicProcedure,
} from "~/server/api/trpc";
import {
	getLatestBlockhash,
	getSignatureStatus,
} from "../../solana/transaction";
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

	getLatestBlockhash: protectedProcedure.query(async () => {
		return await getLatestBlockhash();
	}),

	getSignatureStatus: protectedProcedure
		.input(z.object({ signature: z.string().min(64).max(128) }))
		.query(async ({ input }) => {
			return await getSignatureStatus(input.signature);
		}),
});
