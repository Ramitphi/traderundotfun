import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { searchTokens } from "../services/search.service";

export const searchRouter = createTRPCRouter({
	searchTokens: publicProcedure
		.input(
			z.object({
				search: z.string().trim().min(1).max(100),
			}),
		)
		.query(async ({ input }) => {
			return await searchTokens(input.search);
		}),
});
