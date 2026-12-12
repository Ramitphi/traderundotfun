import TeamPreview from "../_components/CreateTeam/TeamPreview";
import TokenList from "../_components/CreateTeam/TokenList";
import TokenListFooter from "../_components/CreateTeam/TokenListFooter";
import TokenSelectionHeader from "../_components/CreateTeam/TokenSelectionHeader";

export default function CreateTeamPage() {
  return (
    <div className="bg-zinc-950 text-white lg:h-[calc(100dvh-4rem)] lg:overflow-hidden">
      <div className="mx-auto flex h-full max-w-350 flex-col px-6 py-6">
        <div className="mb-6 shrink-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-lime-400">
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

        <div className="grid min-h-0 flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[minmax(0,1fr)]">
          <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
            <TokenSelectionHeader />

            <TokenList />

            <TokenListFooter />
          </section>

          <TeamPreview />
        </div>
      </div>
    </div>
  );
}
