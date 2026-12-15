import type { TTokenPagination } from "@coinclash/packages";
import {
	fetchSolanaPrice,
	fetchSolanaTokens,
	fetchTokensByIds,
} from "../modules/token.repository";

export const getSolanaTokens = async (inputData: TTokenPagination) => {
	const { cursor, limit } = inputData;

	const tokens = await fetchSolanaTokens(inputData);

	const nextCursor = tokens.length === limit ? cursor + 1 : null;

	return {
		nextCursor,
		tokens,
	};
};

export const calculateTeamCreationFee = async () => {
	const solUsdPrice = await fetchSolanaPrice();

	const LAMPORTS_PER_SOL = 1_000_000_000;

	const feeUsd = 0.5;

	const feeSol = feeUsd / solUsdPrice;

	const lamports = Math.ceil(feeSol * LAMPORTS_PER_SOL);

	return {
		feeUsd,
		lamports,
		solUsdPrice,
		feeSol,
	};
};

export const getTokensByIds = async (tokenIds: string[]) => {
	return await fetchTokensByIds(tokenIds);
};

export const calculateSolFee = async (feeUsd: number) => {
	if (!Number.isFinite(feeUsd) || feeUsd <= 0) {
		throw new Error("Invalid Usd price: expected a finite positive number.");
	}

	const solUsdPrice = await fetchSolanaPrice();

	if (!Number.isFinite(solUsdPrice) || solUsdPrice <= 0) {
		throw new Error("Invalid SOL price: expected a finite positive number.");
	}

	const LAMPORTS_PER_SOL = 1_000_000_000;

	const feeSol = feeUsd / solUsdPrice;

	const lamports = Math.ceil(feeSol * LAMPORTS_PER_SOL);

	return {
		feeUsd,
		lamports,
		solUsdPrice,
		feeSol,
	};
};
