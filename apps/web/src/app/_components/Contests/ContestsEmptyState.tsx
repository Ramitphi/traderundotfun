const ContestsEmptyState = () => {
	return (
		<div className="col-span-full flex min-h-60 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-6 text-center">
			<h3 className="font-semibold text-zinc-200">No contests available</h3>

			<p className="mt-2 max-w-sm text-sm text-zinc-500">
				There are no contests available right now. Check back later for upcoming
				contests.
			</p>
		</div>
	);
};

export default ContestsEmptyState;
