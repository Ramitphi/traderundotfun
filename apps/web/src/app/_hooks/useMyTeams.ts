import { api } from "~/trpc/react";

export const useMyTeams = (isAuth: boolean) => {
	const {
		data: teams,
		isLoading: isTeamsLoading,
		isError: isTeamsError,
		refetch: refetchTeams,
	} = api.team.getMyTeams.useQuery(undefined, { enabled: isAuth });

	return { teams, isTeamsError, isTeamsLoading, refetchTeams };
};
