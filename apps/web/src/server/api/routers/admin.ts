import { tokenPaginationSchema } from "@coinclash/packages";
import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";
import {
	syncAllSolanaTokens,
	syncSolanaTokens,
} from "../services/token.service";

export const adminRouter = createTRPCRouter({
	syncSolanaTokens: adminProcedure
		.input(tokenPaginationSchema)
		.mutation(async ({ input }) => {
			return await syncSolanaTokens(input);
		}),

	syncAllSolanaTokens: adminProcedure.mutation(async () => {
		return await syncAllSolanaTokens();
	}),
});
