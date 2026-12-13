"use client";

import { useContests } from "~/app/_hooks/useContests";
import ContestCard from "./ContestCard";
import ContestCardSkeleton from "./ContestCardSkeleton";
import ContestsEmptyState from "./ContestsEmptyState";
import ContestsErrorState from "./ContestsErrorState";

const ContestsList = () => {
	const { contests, isContestsError, isContestsLoading, refetchContests } =
		useContests();

	return (
		<section>
			<div className="mb-5 flex items-center gap-2">
				<h2 className="text-sm font-medium text-zinc-300">
					Available Contests
				</h2>

				<span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
					{contests?.length ?? 0}
				</span>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
				{isContestsLoading ? (
					<ContestCardSkeleton />
				) : isContestsError ? (
					<ContestsErrorState onRetry={() => refetchContests()} />
				) : contests?.length === 0 ? (
					<ContestsEmptyState />
				) : (
					contests?.map((contest) => (
						<ContestCard contest={contest} key={contest.id} />
					))
				)}
			</div>
		</section>
	);
};

export default ContestsList;
