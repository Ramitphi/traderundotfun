import {
	createDuelInputSchema,
	joinRunInputSchema,
	leaderboardInputSchema,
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
	FaucetError,
	latestBlockhash,
	topUpDevnetSol,
} from "~/server/onchain/faucet";
import { getHouse } from "~/server/onchain/house";
import { hasOnchainEntry } from "~/server/onchain/runs";
import { getLeaderboard } from "../services/leaderboard.service";
import {
	claimPayout,
	createDuel,
	createPractice,
	getRunBoard,
	getRunPool,
	getRunState,
	getRunVerify,
	joinRun,
	listRuns,
	onchainAvailable,
	playPractice,
	RunError,
	startSprint,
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

	leaderboard: publicProcedure
		.input(leaderboardInputSchema)
		.query(async ({ ctx, input }) =>
			getLeaderboard(input.period, await viewerId(ctx.user?.user_id)),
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

			return guard(() => joinRun(user, input.runId, input.picks, input.seal));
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

	createDuel: protectedProcedure
		.input(createDuelInputSchema)
		.mutation(async ({ ctx, input }) => {
			const user = await requireUser(ctx.user.user_id);

			const stakeLamports = BigInt(
				Math.round(Number(input?.stakeSol ?? "0") * 1_000_000_000),
			);

			return guard(() => createDuel(user, stakeLamports));
		}),

	/** Whether Solana features (sealing, staked Duels) are switched on. */
	onchain: publicProcedure.query(async () => ({
		available: await onchainAvailable(),
	})),

	/** A recent blockhash from the same network the program lives on. */
	blockhash: protectedProcedure.query(() =>
		guard(async () => {
			try {
				return await latestBlockhash();
			} catch (error) {
				if (error instanceof FaucetError) {
					throw new RunError(error.message, "UNAVAILABLE");
				}
				throw error;
			}
		}),
	),

	/**
	 * Whether the signed-in wallet already has an Entry on chain, so a retry
	 * after a failed save updates the squad instead of paying again.
	 */
	myOnchainEntry: protectedProcedure
		.input(runIdSchema)
		.query(async ({ ctx, input }) => {
			const user = await requireUser(ctx.user.user_id);

			return {
				exists: await hasOnchainEntry(input.runId, user.walletAddress),
			};
		}),

	/**
	 * Sends the signed-in player's prize or refund for a finished paid Run now.
	 * The house signs and pays the fee; calling it twice never pays twice.
	 */
	claim: protectedProcedure
		.input(runIdSchema)
		.mutation(async ({ ctx, input }) => {
			const user = await requireUser(ctx.user.user_id);

			return guard(() => claimPayout(user, input.runId));
		}),

	/** The signed-in player's devnet SOL balance, in lamports. */
	devnetBalance: protectedProcedure.query(async ({ ctx }) => {
		const user = await requireUser(ctx.user.user_id);
		const house = await getHouse();

		if (!house) return null;

		const { value } = await house.rpc
			.getBalance(user.walletAddress as never, { commitment: "confirmed" })
			.send();

		return { lamports: value.toString() };
	}),

	/** Sends a little free devnet SOL from the house to a new player's wallet. */
	topUp: protectedProcedure.mutation(async ({ ctx }) => {
		const user = await requireUser(ctx.user.user_id);

		try {
			return await topUpDevnetSol(user.walletAddress);
		} catch (error) {
			if (error instanceof FaucetError) {
				throw new TRPCError({ code: "BAD_REQUEST", message: error.message });
			}
			throw error;
		}
	}),

	/** A paid Run's pool and the 80% that goes to the winners, from Solana. */
	pool: publicProcedure
		.input(runIdSchema)
		.query(({ input }) => guard(() => getRunPool(input.runId))),

	verify: publicProcedure
		.input(runIdSchema)
		.query(({ ctx, input }) =>
			guard(async () =>
				getRunVerify(input.runId, await viewerId(ctx.user?.user_id)),
			),
		),

	createPractice: publicProcedure.mutation(() => guard(() => createPractice())),

	/** Opens (or joins) a free 10-minute Sprint whose bell rings in about 2 minutes. */
	startSprint: publicProcedure.mutation(() => guard(() => startSprint())),

	playPractice: publicProcedure
		.input(joinRunInputSchema)
		.mutation(({ input }) =>
			guard(() => playPractice(input.runId, input.picks)),
		),
});
