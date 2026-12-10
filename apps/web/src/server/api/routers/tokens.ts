import { tokenPaginationSchema } from "@coinclash/packages";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getSolanaTokens } from "~/server/modules/tokens/token.service";

export const tokensRouter = createTRPCRouter({
  getSolanaTokens: publicProcedure
    .input(tokenPaginationSchema)
    .query(async ({ input }) => {
      return await getSolanaTokens(input);
    }),
});
