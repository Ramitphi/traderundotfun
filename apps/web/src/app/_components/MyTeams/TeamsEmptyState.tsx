import Link from "next/link";

const TeamsEmptyState = () => (
	<div className="col-span-full flex min-h-60 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-6 text-center">
		<h3 className="font-semibold text-zinc-200">No teams yet</h3>

		<p className="mt-2 max-w-sm text-sm text-zinc-500">
			Create your first fantasy team, pick your favorite tokens, and get ready
			to compete in contests.
		</p>

		<Link
			className="mt-5 rounded-lg bg-lime-400 px-5 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
			href="/create-team"
		>
			Create Your First Team
		</Link>
	</div>
);

export default TeamsEmptyState;
