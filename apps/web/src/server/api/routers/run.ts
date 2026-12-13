import {
	joinRunInputSchema,
	runMoveInputSchema,
	runSwapInputSchema,
} from "@coinclash/packages";
import { TRPCError } from "@trpc/server";
import {
	createTRPCRouter,
	protectedProcedure,
	publicProcedure,
} from "~/server/api/trpc";
import {
	createDuel,
	createPractice,
	getRunBoard,
	getRunState,
	joinRun,
	listRuns,
	playPractice,
	RunError,
	swapPick,
	takeProfit,
} from "../services/run.service";
import { getUserByPrivyId } from "../services/user.service";

const TRPC_CODES = {
	BAD_REQUEST: "BAD_REQUEST",
	NOT_FOUND: "NOT_FOUND",
	FORBIDDEN: "FORBIDDEN",
	UNAVAILABLE: "SERVICE_UNAVAILABLE",
} as const;

/** Turns a game-rule error into a response the client can show to the player. */
const guard = async <T>(action: () => Promise<T>): Promise<T> => {
	try {
		return await action();
	} catch (error) {
		if (error instanceof RunError) {
			throw new TRPCError({
				code: TRPC_CODES[error.code],
				message: error.message,
			});
		}

		throw error;
	}
};

const requireUser = async (privyId: string) => {
	const user = await getUserByPrivyId(privyId);

	if (!user) {
		throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
	}

	return user;
};

const viewerId = async (privyId: string | undefined) =>
	privyId ? ((await getUserByPrivyId(privyId))?.id ?? null) : null;

// These request shapes come from the shared package (a newer zod than this
// app's), so they are passed to tRPC whole rather than nested in local schemas.
const runIdSchema = runMoveInputSchema.pick({ runId: true });

const stateInputSchema = runIdSchema.extend({
	entryId: runMoveInputSchema.shape.pickId.optional(),
});

export const runRouter = createTRPCRouter({
	list: publicProcedure.query(async ({ ctx }) =>
		guard(async () => listRuns(await viewerId(ctx.user?.user_id))),
	),

	board: publicProcedure
		.input(runIdSchema)
		.query(({ input }) => guard(() => getRunBoard(input.runId))),

	state: publicProcedure.input(stateInputSchema).query(({ ctx, input }) =>
		guard(async () =>
			getRunState(input.runId, {
				userId: await viewerId(ctx.user?.user_id),
				entryId: input.entryId,
			}),
		),
	),

	join: protectedProcedure
		.input(joinRunInputSchema)
		.mutation(async ({ ctx, input }) => {
			const user = await requireUser(ctx.user.user_id);

			return guard(() => joinRun(user, input.runId, input.picks));
		}),

	takeProfit: protectedProcedure
		.input(runMoveInputSchema)
		.mutation(async ({ ctx, input }) => {
			const user = await requireUser(ctx.user.user_id);

			return guard(() => takeProfit(user, input.runId, input.pickId));
		}),

	swap: protectedProcedure
		.input(runSwapInputSchema)
		.mutation(async ({ ctx, input }) => {
			const user = await requireUser(ctx.user.user_id);

			return guard(() =>
				swapPick(user, input.runId, input.pickId, input.runTokenId),
			);
		}),

	createDuel: protectedProcedure.mutation(async ({ ctx }) => {
		const user = await requireUser(ctx.user.user_id);

		return guard(() => createDuel(user));
	}),

	createPractice: publicProcedure.mutation(() => guard(() => createPractice())),

	playPractice: publicProcedure
		.input(joinRunInputSchema)
		.mutation(({ input }) =>
			guard(() => playPractice(input.runId, input.picks)),
		),
});
