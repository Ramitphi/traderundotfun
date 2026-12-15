import { api } from "~/trpc/react";

export const useGenerateRunEntryQuote = () => {
	const {
		mutateAsync: generateRunEntryQuote,
		isError: isRunQuoteError,
		isPending: isRunQuotePending,
		error: runQuoteError,
	} = api.run.generateEntryQuote.useMutation();

	return {
		generateRunEntryQuote,
		isRunQuoteError,
		isRunQuotePending,
		runQuoteError,
	};
};
