import { api } from "../../trpc/react";

export const useVerifyRunPayment = () => {
	return api.run.verifyPayment.useMutation();
};
