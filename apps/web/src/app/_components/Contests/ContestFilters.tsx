const ContestFilters = () => {
	return (
		<div className="mb-6 flex flex-wrap items-center justify-between gap-4">
			<div className="flex flex-wrap items-center gap-2">
				<button
					className="cursor-pointer rounded-lg border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-400"
					type="button"
				>
					All Contests
				</button>

				{["Upcoming", "Live", "Completed"].map((status) => (
					<button
						className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900/30 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
						key={status}
						type="button"
					>
						{status}
					</button>
				))}
			</div>

			<select
				aria-label="Filter by contest format"
				className="h-10 cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900 px-4 text-sm text-zinc-300 outline-none focus:border-lime-400"
			>
				<option value="ALL">All Formats</option>
				<option value="MINI">MINI</option>
				<option value="VOLLEY">VOLLEY</option>
				<option value="FULL">FULL</option>
			</select>
		</div>
	);
};

export default ContestFilters;
