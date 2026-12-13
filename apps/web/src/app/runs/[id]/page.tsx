import { Suspense } from "react";
import RunView from "../../_components/Runs/RunView";

export default async function RunPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	return (
		<Suspense
			fallback={
				<p className="py-24 text-center text-sm text-zinc-500">Loading run…</p>
			}
		>
			<RunView runId={id} />
		</Suspense>
	);
}
