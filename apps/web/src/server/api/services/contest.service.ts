import { fetchContests } from "../modules/contest.repository";

export const getContests = async () => {
	return await fetchContests();
};
