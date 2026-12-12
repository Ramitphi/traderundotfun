import { api } from "~/trpc/react";

export const useTeamCreationFee = (isAuth: boolean) => {
  return api.tokens.getTeamCreationFee.useQuery(undefined, {
    staleTime: 60_000,
    refetchInterval: 60_000,
    enabled: isAuth,
  });
};
