import {
	fetchSearchTokens,
	getCachedSolanaTokenIds,
} from "../modules/search.repository";
import { fetchTokensByIds } from "../modules/token.repository";

export const searchTokens = async (search: string) => {
	const [searchResults, solanaIds] = await Promise.all([
		fetchSearchTokens(search),
		getCachedSolanaTokenIds(),
	]);

	const filteredTokenIds = searchResults
		.filter(({ id }) => solanaIds.has(id))
		.map(({ id }) => id);

	if (filteredTokenIds.length === 0) return [];

	return await fetchTokensByIds(filteredTokenIds);
};
