import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getContests } from "../services/contest.service";

export const contestRouter = createTRPCRouter({
	getContests: publicProcedure.query(async () => {
		return await getContests();
	}),
});
