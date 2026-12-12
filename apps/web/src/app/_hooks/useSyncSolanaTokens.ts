import { api } from "~/trpc/react";

export const useSyncSolanaTokens = () => {
	const { mutate, data, isError, isPending, isSuccess, error } =
		api.admin.syncAllSolanaTokens.useMutation();

	return {
		syncTokens: mutate,
		data,
		isError,
		isPending,
		isSuccess,
		error,
	};
};
