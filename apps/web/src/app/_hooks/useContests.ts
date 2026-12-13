import { api } from "~/trpc/react";

export const useContests = () => {
	const {
		data: contests,
		isLoading: isContestsLoading,
		isError: isContestsError,
		refetch: refetchContests,
	} = api.contest.getContests.useQuery();

	return { contests, isContestsLoading, refetchContests, isContestsError };
};
