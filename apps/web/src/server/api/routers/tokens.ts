import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getSolanaTokens } from "../../modules/tokens/token.service";

export const tokensRouter = createTRPCRouter({
  getSolanaTokens: publicProcedure.query(async () => {
    return await getSolanaTokens();
  }),
});
