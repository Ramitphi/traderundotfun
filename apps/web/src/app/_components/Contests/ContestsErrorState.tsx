interface Props {
	onRetry: () => void;
}

const ContestsErrorState = ({ onRetry }: Props) => {
	return (
		<div
			className="col-span-full flex min-h-60 flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 text-center"
			role="alert"
		>
			<h3 className="font-semibold text-zinc-200">Unable to load contests</h3>

			<p className="mt-2 max-w-sm text-sm text-zinc-500">
				Something went wrong while fetching contests. Please try again.
			</p>

			<button
				className="mt-5 cursor-pointer rounded-lg bg-lime-400 px-5 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
				onClick={onRetry}
				type="button"
			>
				Try Again
			</button>
		</div>
	);
};

export default ContestsErrorState;
