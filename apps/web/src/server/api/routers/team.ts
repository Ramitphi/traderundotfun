import { paymentQuoteSchema } from "@coinclash/packages";
import { TRPCError } from "@trpc/server";
import { z } from "zod/v4";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import {
	generateTeamCreationQuote,
	verifyTeamPayment,
} from "../services/payment.service";
import { getMyTeams } from "../services/team.service";
import { getUserByPrivyId } from "../services/user.service";

export const createTeamSchema = z.object({
	quote: paymentQuoteSchema,
	signature: z.string().min(1),
	base58Sign: z.string().min(1),
});

export const teamRouter = createTRPCRouter({
	generateCreationQuote: protectedProcedure
		.input(
			z.object({
				teamName: z.string().trim().min(1).max(30),
				tokenIds: z.array(z.string().trim().min(1)),
				format: z.enum(["MINI", "VOLLEY", "FULL"]),
			}),
		)
		.mutation(async ({ ctx, input }) => {
			const { teamName, tokenIds, format } = input;
			const { user } = ctx;

			const dbUser = await getUserByPrivyId(user.user_id);

			if (!dbUser?.walletAddress) {
				throw new TRPCError({
					code: "BAD_REQUEST",
					message: "address not found",
				});
			}

			const { quote, signature } = await generateTeamCreationQuote({
				format,
				teamName,
				tokenIds,
				userId: dbUser.id,
				walletAddress: dbUser.walletAddress,
			});

			return { quote, signature };
		}),

	createTeam: protectedProcedure
		.input(createTeamSchema)
		.mutation(async ({ ctx, input }) => {
			const { base58Sign, quote, signature } = input;

			const user = await getUserByPrivyId(ctx.user.user_id);

			if (!user) {
				throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
			}

			const teamId = await verifyTeamPayment({
				base58Sign,
				quote,
				signature,
				userId: user.id,
			});

			return teamId;
		}),

	getMyTeams: protectedProcedure.query(async ({ ctx }) => {
		const user = await getUserByPrivyId(ctx.user.user_id);

		if (!user) {
			throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
		}

		return await getMyTeams(user.id);
	}),
});
