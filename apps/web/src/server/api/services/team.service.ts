import { getTeamsByUserId } from "../modules/team.repository";
import { fetchTokensByIds } from "../modules/token.repository";

export const getMyTeams = async (userId: string) => {
	const teams = await getTeamsByUserId(userId);

	if (teams.length === 0) return [];

	const coinGeckoIds = teams.flatMap(({ coinGeckoIds }) => coinGeckoIds);

	const uniqueIds = [...new Set(coinGeckoIds)];

	const tokenMetadata = await fetchTokensByIds(uniqueIds);

	const tokenMap = new Map(tokenMetadata.map((token) => [token.id, token]));

	const structedTeamData = teams.map((team) => {
		const tokens = team.coinGeckoIds.map((ids) => tokenMap.get(ids));

		return {
			...team,
			tokens,
		};
	});

	return structedTeamData;
};
