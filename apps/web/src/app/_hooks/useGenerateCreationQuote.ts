import { api } from "~/trpc/react";

export const useGenerateCreationQuote = () => {
	const {
		mutateAsync: generateCreationQuote,
		isError: isQuoteError,
		isPending: isQuotePending,
		error: quoteError,
	} = api.team.generateCreationQuote.useMutation();

	return { generateCreationQuote, isQuoteError, isQuotePending, quoteError };
};
