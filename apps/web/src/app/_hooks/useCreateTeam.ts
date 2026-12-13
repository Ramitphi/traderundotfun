import { api } from "~/trpc/react";

export const useCreateTeam = () => {
	const {
		mutateAsync: createTeam,
		isError: isCreatingTeamError,
		isPending: isCreatingTeamPending,
	} = api.team.createTeam.useMutation();

	return { createTeam, isCreatingTeamError, isCreatingTeamPending };
};
