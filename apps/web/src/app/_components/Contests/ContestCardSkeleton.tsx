const ContestCardSkeleton = () => {
	return (
		<article
			aria-hidden="true"
			className="flex h-full animate-pulse flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30"
		>
			<div className="flex flex-1 flex-col p-5">
				{/* Contest name and status */}
				<div className="flex items-center justify-between gap-3">
					<div className="h-5 w-36 rounded bg-zinc-800" />
					<div className="h-6 w-16 rounded-md bg-zinc-800" />
				</div>

				{/* Format and duration */}
				<div className="mt-3 flex items-center gap-2">
					<div className="h-6 w-24 rounded-md bg-zinc-800" />
					<div className="h-3 w-20 rounded bg-zinc-800" />
				</div>

				{/* Contest details */}
				<div className="mt-6 grid grid-cols-3 gap-3">
					<div>
						<div className="h-3 w-14 rounded bg-zinc-800" />
						<div className="mt-2 h-5 w-20 max-w-full rounded bg-zinc-800" />
					</div>

					<div>
						<div className="h-3 w-12 rounded bg-zinc-800" />
						<div className="mt-2 h-5 w-16 max-w-full rounded bg-zinc-800" />
					</div>

					<div>
						<div className="h-3 w-14 rounded bg-zinc-800" />
						<div className="mt-2 h-5 w-8 rounded bg-zinc-800" />
					</div>
				</div>

				{/* Contest occupancy */}
				<div className="mt-6">
					<div className="flex items-center justify-between">
						<div className="h-3 w-24 rounded bg-zinc-800" />
						<div className="h-3 w-16 rounded bg-zinc-800" />
					</div>

					<div className="mt-2 h-1.5 rounded-full bg-zinc-800" />
				</div>
			</div>

			{/* Contest footer */}
			<div className="shrink-0 border-t border-zinc-800 p-5">
				<div className="mb-4 flex items-center justify-between">
					<div className="h-3 w-16 rounded bg-zinc-800" />
					<div className="h-3 w-20 rounded bg-zinc-800" />
				</div>

				<div className="h-10 w-full rounded-lg bg-zinc-800" />
			</div>
		</article>
	);
};

export default ContestCardSkeleton;
