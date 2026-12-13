const TOKEN_SLOTS = ["slot-1", "slot-2", "slot-3", "slot-4", "slot-5"];

export const TeamCardSkeleton = () => (
	<article
		aria-hidden="true"
		className="animate-pulse overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30"
	>
		<div className="p-5">
			<div className="flex items-center justify-between gap-3">
				<div className="h-5 w-32 rounded-md bg-zinc-800" />
				<div className="h-7 w-12 rounded-md bg-zinc-800" />
			</div>

			<div className="mt-2 h-3 w-28 rounded bg-zinc-800" />

			<div className="mt-6">
				<div className="mb-3 h-3 w-24 rounded bg-zinc-800" />

				<div className="grid grid-cols-5 gap-2">
					{TOKEN_SLOTS.map((slot) => (
						<div
							className="flex min-w-0 flex-col items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 p-2"
							key={slot}
						>
							<div className="size-9 rounded-full bg-zinc-800" />
							<div className="h-3 w-6 rounded bg-zinc-800" />
						</div>
					))}
				</div>
			</div>

			<div className="mt-5 flex items-center justify-between">
				<div className="h-3 w-24 rounded bg-zinc-800" />
				<div className="h-3 w-16 rounded bg-zinc-800" />
			</div>

			<div className="mt-2 h-1.5 rounded-full bg-zinc-800" />
		</div>

		<div className="border-t border-zinc-800 p-5">
			<div className="mb-4 flex items-center justify-between">
				<div className="h-3 w-24 rounded bg-zinc-800" />
				<div className="h-3 w-16 rounded bg-zinc-800" />
			</div>

			<div className="h-10 w-full rounded-lg bg-zinc-800" />
		</div>
	</article>
);
