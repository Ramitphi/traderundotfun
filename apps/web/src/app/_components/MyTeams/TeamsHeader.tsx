import Link from "next/link";

const TeamsHeader = () => {
	return (
		<div className="mb-8 flex flex-wrap items-center justify-between gap-4">
			<div>
				<h1 className="text-2xl font-bold text-white">My Teams</h1>

				<p className="mt-1 text-sm text-zinc-500">
					Manage your fantasy teams and enter contests.
				</p>
			</div>

			<Link
				className="rounded-lg bg-lime-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
				href="/create-team"
			>
				+ Create Team
			</Link>
		</div>
	);
};

export default TeamsHeader;
