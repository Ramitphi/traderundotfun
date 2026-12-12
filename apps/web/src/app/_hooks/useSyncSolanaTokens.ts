import { api } from "~/trpc/react";

export const useSyncSolanaTokens = () => {
  const { mutate, data, isError, isPending, isSuccess, error } =
    api.tokens.syncSolanaTokens.useMutation();

  return {
    syncTokens: mutate,
    data,
    isError,
    isPending,
    isSuccess,
    error,
  };
};
