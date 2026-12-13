import { Suspense } from "react";
import TeamFormatSelector from "../_components/CreateTeam/TeamFormatSelector";
import TeamPreview from "../_components/CreateTeam/TeamPreview";
import TokenSelection from "../_components/CreateTeam/TokenSelection";

export default function CreateTeamPage() {
  return (
    <div className="bg-zinc-950 text-white lg:h-[calc(100dvh-4rem)] lg:overflow-hidden">
      <div className="mx-auto flex h-full max-w-350 flex-col px-6 py-6">
        <div className="mb-6 shrink-0">
          <p className="mb-2 text-xs font-semibold tracking-widest text-lime-400 uppercase">
            Build your lineup
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Create your team
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Pick your favorite Solana tokens and compete in fantasy crypto
            contests.
          </p>
        </div>

        <Suspense fallback={<div>...loading</div>}>
          <TeamFormatSelector />
        </Suspense>

        <div className="grid min-h-0 flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[minmax(0,1fr)]">
          <Suspense fallback={<div>...loading</div>}>
            <TokenSelection />
          </Suspense>

          <Suspense fallback={<div>...loading</div>}>
            <TeamPreview />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
