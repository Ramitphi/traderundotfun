import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { syncUser } from "../services/user.service";

export const userRouter = createTRPCRouter({
	syncUser: protectedProcedure.mutation(async ({ ctx }) => {
		return await syncUser({ privyId: ctx.user.user_id });
	}),
});
