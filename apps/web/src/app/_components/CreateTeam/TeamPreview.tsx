const TEAM_SLOTS = [
  { id: "slot-one", label: "01" },
  { id: "slot-two", label: "02" },
  { id: "slot-three", label: "03" },
  { id: "slot-four", label: "04" },
  { id: "slot-five", label: "05" },
];

const TeamPreview = () => {
  return (
    <aside className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
      {/* Team Preview Header */}
      <div className="shrink-0 border-b border-zinc-800 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your Team</h2>

          <span className="rounded-md border border-lime-400/20 bg-lime-400/10 px-2.5 py-1 text-xs font-semibold text-lime-400">
            MINI
          </span>
        </div>

        <p className="mt-1 text-sm text-zinc-500">5-token team format</p>

        <label
          htmlFor="teamName"
          className="mb-2 mt-4 block text-sm font-medium text-zinc-300"
        >
          Team Name
        </label>

        <input
          id="teamName"
          name="teamName"
          type="text"
          placeholder="e.g. Solana Warriors"
          className="h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/20"
        />
      </div>

      {/* Team Slots */}
      <div className="min-h-0 flex-1 space-y-2 p-5 lg:overflow-y-auto">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Your lineup
          </span>

          <button
            type="button"
            className="text-xs text-zinc-400 transition-colors hover:text-red-400"
          >
            Clear All
          </button>
        </div>

        {TEAM_SLOTS.map((slot) => (
          <div
            key={slot.id}
            className="flex h-12 items-center gap-3 rounded-lg border border-dashed border-zinc-700 bg-zinc-950/50 px-3"
          >
            <span className="text-xs font-medium text-zinc-500">
              {slot.label}
            </span>

            <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-dashed border-zinc-700 text-sm text-zinc-500">
              +
            </div>

            <span className="text-xs text-zinc-500">Empty token slot</span>
          </div>
        ))}

        {/* Team Progress */}
        <div className="pt-4">
          <div className="mb-2 flex items-center justify-between text-xs text-zinc-500">
            <span>Team completion</span>
            <span>0%</span>
          </div>

          <div
            role="progressbar"
            aria-label="Team completion"
            aria-valuenow={0}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 overflow-hidden rounded-full bg-zinc-800"
          >
            <div className="h-full w-0 rounded-full bg-lime-400" />
          </div>
        </div>
      </div>

      {/* Fixed Team Creation Footer */}
      <div className="shrink-0 border-t border-zinc-800 p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-400">Team creation fee</p>

            <p className="mt-1 text-xs text-zinc-500">
              Payable in SOL · Devnet
            </p>
          </div>

          <span className="text-2xl font-bold tabular-nums">$0.50</span>
        </div>

        <button
          type="button"
          disabled
          className="h-11 w-full rounded-lg bg-lime-400 text-sm font-bold text-zinc-950 transition-colors hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
        >
          Create Team
        </button>

        <p className="mt-3 text-center text-xs text-zinc-500">
          Build your team. Enter contests. Climb the leaderboard.
        </p>
      </div>
    </aside>
  );
};

export default TeamPreview;
