import type { IPaymentQuote } from "@coinclash/packages";
import { env } from "~/env";
import { signPaymentQuote } from "../lib/lib";
import { calculateTeamCreationFee } from "./token.service";

export const generateTeamCreationQuote = async ({
	teamName,
	tokenIds,
	userId,
	walletAddress,
}: {
	userId: string;
	walletAddress: string;
	tokenIds: string[];
	teamName: string;
}) => {
	const { lamports } = await calculateTeamCreationFee();

	const now = Date.now();

	const quoteId = crypto.randomUUID();

	const quote: IPaymentQuote = {
		teamName,
		tokenIds,
		userId,
		walletAddress,
		quoteId,
		lamports,
		treasuryAddress: env.TREASURY_WALLET_ADDRESS,
		issuedAt: now,
		expiresAt: now + 5 * 60 * 1000,
	};

	const signature = signPaymentQuote(quote);

	return { signature, quote };
};
