import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";
import { tokensRouter } from "./routers/tokens";
import { walletRouter } from "./routers/wallet";

export const appRouter = createTRPCRouter({
	tokens: tokensRouter,
	wallet: walletRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
