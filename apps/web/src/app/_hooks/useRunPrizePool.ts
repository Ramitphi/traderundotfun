import { api } from "../../trpc/react";

export const useRunPrizePool = (runId: string) => {
	const {
		data: prizePoolData,
		isLoading: isPrizePoolLoading,
		isError: isPrizePoolError,
	} = api.run.getPrizePool.useQuery(
		{ runId },
		{ enabled: Boolean(runId), refetchInterval: 10_000 },
	);

	return { prizePoolData, isPrizePoolError, isPrizePoolLoading };
};
