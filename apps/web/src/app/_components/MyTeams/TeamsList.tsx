"use client";

import { useMyTeams } from "~/app/_hooks/useMyTeams";
import { useTradeWallet } from "../../_hooks/useTradeWallet";
import TeamCard from "./TeamCard";
import { TeamCardSkeleton } from "./TeamCardSkeleton";
import TeamsEmptyState from "./TeamsEmptyState";
import TeamsErrorState from "./TeamsErrorState";
import TeamsWalletDisconnected from "./TeamsWalletDisconnected";

const SKELETON_IDS = ["team-1", "team-2", "team-3"];

const TeamsList = () => {
	const { isConnected, ready, connect } = useTradeWallet();

	const isAuth = ready && isConnected;

	const { isTeamsError, isTeamsLoading, refetchTeams, teams } =
		useMyTeams(isAuth);

	return (
		<>
			<div className="mb-5 flex items-center gap-2">
				<h2 className="text-sm font-medium text-zinc-300">Your Teams</h2>

				<span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
					{teams?.length ?? 0}
				</span>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
				{!ready || (isAuth && isTeamsLoading) ? (
					SKELETON_IDS.map((id) => <TeamCardSkeleton key={id} />)
				) : !isConnected ? (
					<TeamsWalletDisconnected onConnect={connect} />
				) : isTeamsError ? (
					<TeamsErrorState onRetry={() => refetchTeams()} />
				) : teams?.length === 0 ? (
					<TeamsEmptyState />
				) : (
					teams?.map((team) => <TeamCard key={team.id} team={team} />)
				)}
			</div>
		</>
	);
};

export default TeamsList;
