import { tokenPaginationSchema } from "@coinclash/packages";
import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getSolanaTokens, getTokensByIds } from "../services/token.service";

export const tokensRouter = createTRPCRouter({
  getSolanaTokens: publicProcedure
    .input(tokenPaginationSchema)
    .query(async ({ input }) => {
      return await getSolanaTokens(input);
    }),

  getTokensByIds: publicProcedure
    .input(
      z.object({
        tokenIds: z.array(z.string().trim()).min(1).max(5),
      }),
    )
    .query(async ({ input }) => {
      return await getTokensByIds(input.tokenIds);
    }),
});
