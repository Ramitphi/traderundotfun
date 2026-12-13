import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";
import { adminRouter } from "./routers/admin";
import { contestRouter } from "./routers/contest";
import { runRouter } from "./routers/run";
import { searchRouter } from "./routers/search";
import { teamRouter } from "./routers/team";
import { tokensRouter } from "./routers/tokens";
import { userRouter } from "./routers/user";
import { walletRouter } from "./routers/wallet";

export const appRouter = createTRPCRouter({
	tokens: tokensRouter,
	wallet: walletRouter,
	user: userRouter,
	admin: adminRouter,
	team: teamRouter,
	search: searchRouter,
	contest: contestRouter,
	run: runRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
