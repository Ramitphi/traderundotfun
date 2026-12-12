import { tokenPaginationSchema } from "@coinclash/packages";
import {
  adminProcedure,
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";
import { getSolanaTokens, syncSolanaTokens } from "../services/token.service";

export const tokensRouter = createTRPCRouter({
  getSolanaTokens: publicProcedure
    .input(tokenPaginationSchema)
    .query(async ({ input }) => {
      return await getSolanaTokens(input);
    }),

  syncSolanaTokens: adminProcedure
    .input(tokenPaginationSchema)
    .mutation(async ({ input }) => {
      return await syncSolanaTokens(input);
    }),
});
