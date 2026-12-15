import type { TRunPaymentQuote } from "@coinclash/packages";
import { useTeamPayment } from "./useTeamPayment";
import { useVerifyRunPayment } from "./useVerifyRunPayment";

export const useRunPayment = () => {
	const { executeTeamPayment } = useTeamPayment();

	const {
		mutateAsync: verifyRunPayment,
		isPending: isVerifying,
		isError,
		error,
	} = useVerifyRunPayment();

	const executeRunPayment = async ({
		quote,
		signature,
	}: {
		quote: TRunPaymentQuote;
		signature: string;
	}) => {
		if (quote.purpose !== "RUN_ENTRY") {
			throw new Error("Invalid payment purpose");
		}

		const base58Sign = await executeTeamPayment({ quote });

		const runEntryId = await verifyRunPayment({
			quote,
			signature,
			base58Sign,
		});

		return runEntryId;
	};

	return { executeRunPayment, isVerifying, isError, error };
};
