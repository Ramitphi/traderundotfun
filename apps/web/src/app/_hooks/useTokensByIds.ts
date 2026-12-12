import { keepPreviousData } from "@tanstack/react-query";
import { api } from "~/trpc/react";

export const useTokensByIds = (tokenIds: string[]) => {
  return api.tokens.getTokensByIds.useQuery(
    { tokenIds },
    { enabled: tokenIds.length > 0, placeholderData: keepPreviousData },
  );
};
