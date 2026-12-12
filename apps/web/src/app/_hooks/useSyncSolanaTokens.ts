import { api } from "~/trpc/react";

export const useSyncSolanaTokens = () => {
	const { mutate, data, isError, isPending, isSuccess, error } =
		api.tokens.syncAllSolanaTokens.useMutation();

	return {
		syncTokens: mutate,
		data,
		isError,
		isPending,
		isSuccess,
		error,
	};
};
