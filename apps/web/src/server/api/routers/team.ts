import { TRPCError } from "@trpc/server";
import z from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { generateTeamCreationQuote } from "../services/payment.service";
import { getUserByPrivyId } from "../services/user.service";

export const teamRouter = createTRPCRouter({
	generateCreationQuote: protectedProcedure
		.input(
			z.object({
				teamName: z.string().trim().min(1).max(30),
				tokenIds: z.array(z.string().trim().min(1)).length(5),
			}),
		)
		.mutation(async ({ ctx, input }) => {
			const { teamName, tokenIds } = input;
			const { user } = ctx;

			const dbUser = await getUserByPrivyId(user.user_id);

			if (!dbUser?.walletAddress) {
				throw new TRPCError({
					code: "BAD_REQUEST",
					message: "address not found",
				});
			}

			const { quote, signature } = await generateTeamCreationQuote({
				teamName,
				tokenIds,
				userId: dbUser.id,
				walletAddress: dbUser.walletAddress,
			});

			return { quote, signature };
		}),
});
