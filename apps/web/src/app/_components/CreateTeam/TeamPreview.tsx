"use client";

import {
	TEAM_FORMAT_CONFIG,
	TEAM_ROLE_CONFIG,
	type TTeamRole,
	validateLineup,
} from "@coinclash/packages";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCreateTeam } from "~/app/_hooks/useCreateTeam";
import { useGenerateCreationQuote } from "~/app/_hooks/useGenerateCreationQuote";
import { useSelectedTokens } from "~/app/_hooks/useSelectedTokens";
import { useTeamCreationFee } from "~/app/_hooks/useTeamCreationFee";
import { useTeamPayment } from "~/app/_hooks/useTeamPayment";
import { useTokensByIds } from "~/app/_hooks/useTokensByIds";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { useTeamStore } from "~/app/_stores/team.store";

const TeamPreview = () => {
	const router = useRouter();

	const { selectedFormat, setTargetRole } = useTeamStore();

	const { tokenLimit } = TEAM_FORMAT_CONFIG[selectedFormat];

	const roles: readonly TTeamRole[] = TEAM_FORMAT_CONFIG[selectedFormat].roles;

	const [teamName, setTeamName] = useState("");

	const [isCreatingTeam, setIsCreatingTeam] = useState(false);

	const { address, isConnected } = useTradeWallet();

	const isAuth = !!address && isConnected;

	const { createTeam, isCreatingTeamPending } = useCreateTeam();

	const {
		data: feeData,
		isLoading: isFeeLoading,
		isError: isFeeError,
	} = useTeamCreationFee(isAuth);

	const { executeTeamPayment } = useTeamPayment();

	const {
		lineup,
		picks,
		uniqueTokenIds,
		nextRole,
		unselectToken,
		assignRole,
		clearSelectedTokens,
	} = useSelectedTokens();

	const { generateCreationQuote, isQuoteError, isQuotePending, quoteError } =
		useGenerateCreationQuote();

	const selectedTokens = uniqueTokenIds.length;

	const { data, isFetching, isError } = useTokensByIds(uniqueTokenIds);

	const selectedPercentage = Math.round((selectedTokens / tokenLimit) * 100);

	const isLineupValid = validateLineup(selectedFormat, picks) === null;

	const hasAllTokenData = uniqueTokenIds.every((tokenId) =>
		data?.some(({ id }) => id === tokenId),
	);

	const canCreateTeam =
		!!teamName.trim() &&
		isLineupValid &&
		hasAllTokenData &&
		!isFetching &&
		!isError &&
		isConnected &&
		!!address &&
		!isCreatingTeam &&
		!isCreatingTeamPending &&
		!isQuotePending;

	const handleCreateTeam = async () => {
		if (!canCreateTeam) return;

		setIsCreatingTeam(true);

		try {
			const { quote, signature } = await generateCreationQuote({
				picks,
				teamName: teamName.trim(),
				format: selectedFormat,
			});

			const base58Sign = await executeTeamPayment({ quote });

			const teamId = await createTeam({ base58Sign, quote, signature });

			if (!teamId) {
				throw new Error("Team creation failed");
			}
			setTeamName("");
			clearSelectedTokens();
			router.push("/teams");
		} catch (error) {
			console.log(error);
		} finally {
			setIsCreatingTeam(false);
		}
	};
	return (
		<aside className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
			<div className="shrink-0 border-b border-zinc-800 p-5">
				<div className="flex items-center justify-between">
					<h2 className="text-lg font-semibold">Your Team</h2>

					<span className="rounded-md border border-lime-400/20 bg-lime-400/10 px-2.5 py-1 text-xs font-semibold text-lime-400">
						{selectedFormat}
					</span>
				</div>

				<p className="mt-1 text-sm text-zinc-500">
					{tokenLimit}-token team format
				</p>

				<label
					className="mt-4 mb-2 block text-sm font-medium text-zinc-300"
					htmlFor="teamName"
				>
					Team Name
				</label>

				<input
					className="h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 text-sm text-white transition-colors outline-none placeholder:text-zinc-500 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/20"
					id="teamName"
					name="teamName"
					onChange={(e) => {
						if (e.target.value.length >= 30) return;
						setTeamName(e.target.value);
					}}
					placeholder="e.g. Solana Warriors"
					type="text"
					value={teamName}
				/>
			</div>

			<div className="min-h-0 flex-1 space-y-2 p-5 lg:overflow-y-auto">
				<div className="mb-3 flex items-center justify-between">
					<span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
						Your lineup
					</span>

					<button
						className="cursor-pointer text-xs text-zinc-400 transition-colors hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
						disabled={uniqueTokenIds.length === 0}
						onClick={() => clearSelectedTokens()}
						type="button"
					>
						Clear All
					</button>
				</div>

				{roles.map((role) => {
					const roleConfig = TEAM_ROLE_CONFIG[role];

					const tokenId = lineup[role];

					const token = data?.find(({ id }) => id === tokenId);

					const isNext = !tokenId && nextRole === role;

					return (
						<div
							className={`rounded-lg border px-3 py-2.5 ${
								tokenId
									? "border-lime-400/20 bg-lime-400/5"
									: isNext
										? "border-dashed border-lime-400/60 bg-lime-400/5"
										: "border-dashed border-zinc-700 bg-zinc-950/50"
							}`}
							key={role}
						>
							<div className="flex items-baseline justify-between gap-2">
								<span className="text-xs font-bold tracking-wide text-lime-400 uppercase">
									{roleConfig.label}
								</span>

								<span
									className="truncate text-[10px] text-zinc-500"
									title={`Scores on: ${roleConfig.scoresOn}. Risk: ${roleConfig.risk}.`}
								>
									{roleConfig.tagline}
								</span>
							</div>

							<div className="mt-2 flex h-8 items-center gap-3">
								{tokenId && !token && isFetching ? (
									<div className="flex flex-1 animate-pulse items-center gap-3">
										<div className="size-7 shrink-0 rounded-full bg-zinc-800" />

										<div className="flex min-w-0 flex-1 flex-col gap-1.5">
											<div className="h-2.5 w-20 rounded bg-zinc-800" />
											<div className="h-2 w-10 rounded bg-zinc-800" />
										</div>
									</div>
								) : tokenId ? (
									<>
										{token ? (
											<Image
												alt={token.name}
												className="size-7 shrink-0 rounded-full object-cover"
												height={28}
												src={token.image}
												width={28}
											/>
										) : (
											<div className="size-7 shrink-0 rounded-full bg-zinc-800" />
										)}

										<div className="min-w-0 flex-1">
											<p className="truncate text-xs font-medium text-zinc-100">
												{token?.name ?? tokenId}
											</p>

											<p className="text-[10px] text-zinc-500 uppercase">
												{token?.symbol ?? ""}
											</p>
										</div>

										<select
											aria-label={`Role for ${token?.name ?? tokenId}`}
											className="h-7 cursor-pointer rounded-md border border-zinc-700 bg-zinc-950 px-1.5 text-[11px] text-zinc-300 outline-none focus:border-lime-400"
											onChange={(e) =>
												assignRole(tokenId, e.target.value as TTeamRole)
											}
											value={role}
										>
											{roles.map((option) => (
												<option key={option} value={option}>
													{TEAM_ROLE_CONFIG[option].label}
												</option>
											))}
										</select>

										<button
											aria-label={`Remove ${token?.name ?? tokenId}`}
											className="cursor-pointer rounded-md px-2 py-1 text-xs text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
											onClick={() => unselectToken(tokenId)}
											type="button"
										>
											Remove
										</button>
									</>
								) : (
									<button
										className="flex flex-1 cursor-pointer items-center gap-3 text-left"
										onClick={() => setTargetRole(role)}
										type="button"
									>
										<span
											className={`flex size-7 shrink-0 items-center justify-center rounded-full border border-dashed text-sm ${
												isNext
													? "border-lime-400/60 text-lime-400"
													: "border-zinc-700 text-zinc-500"
											}`}
										>
											+
										</span>

										<span
											className={`text-xs ${isNext ? "text-lime-400" : "text-zinc-500"}`}
										>
											{isNext
												? "Next token you add goes here"
												: `Pick a ${roleConfig.label}`}
										</span>
									</button>
								)}
							</div>
						</div>
					);
				})}

				<div className="pt-4">
					<div className="mb-2 flex items-center justify-between text-xs text-zinc-500">
						<span>Team completion</span>
						<span>{selectedPercentage}%</span>
					</div>

					<div
						aria-label="Team completion"
						aria-valuemax={100}
						aria-valuemin={0}
						aria-valuenow={selectedPercentage}
						className="h-1.5 overflow-hidden rounded-full bg-zinc-800"
						role="progressbar"
					>
						<div
							className="h-full rounded-full bg-lime-400 transition-[width] duration-300"
							style={{ width: `${selectedPercentage}%` }}
						/>
					</div>
				</div>
			</div>

			<div className="shrink-0 border-t border-zinc-800 p-5">
				<div className="mb-4 flex items-center justify-between">
					<div>
						<p className="text-sm text-zinc-400">Team creation fee</p>
					</div>

					<span className="text-2xl font-bold tabular-nums">$0.50</span>
				</div>

				<button
					className="h-11 w-full cursor-pointer rounded-lg bg-lime-400 text-sm font-bold text-zinc-950 transition-colors hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
					disabled={!canCreateTeam}
					onClick={handleCreateTeam}
					type="button"
				>
					{isQuotePending
						? "Preparing payment..."
						: isCreatingTeamPending
							? "Verifying payment..."
							: isCreatingTeam
								? "Processing payment..."
								: isFeeLoading
									? "Fetching fee..."
									: isQuoteError
										? (quoteError?.message ?? "Unable to fetch payment")
										: isFeeError
											? "Unable to fetch fee"
											: feeData
												? `Create Team ${feeData.feeSol.toFixed(6)} SOL`
												: "Create Team"}
				</button>

				<p className="mt-3 text-center text-xs text-zinc-500">
					Every role scores differently each hour. Put each token where it fits.
				</p>
			</div>
		</aside>
	);
};

export default TeamPreview;
