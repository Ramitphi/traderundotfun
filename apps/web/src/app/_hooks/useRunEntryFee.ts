import { api } from "../../trpc/react";

export const useRunEntryFee = (runId: string) => {
	return api.run.getEntryFee.useQuery(
		{ runId },
		{ enabled: Boolean(runId), staleTime: 30_000 },
	);
};
