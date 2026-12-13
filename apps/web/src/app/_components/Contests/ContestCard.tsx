const ContestCard = () => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/30">
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="truncate font-semibold text-zinc-100">
            Solana Flash Clash
          </h3>

          <span className="flex items-center gap-1.5 rounded-md bg-lime-400/10 px-2.5 py-1 text-xs font-semibold text-lime-400">
            <span className="size-1.5 rounded-full bg-lime-400" />
            OPEN
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-300">
            MINI · 5 Tokens
          </span>

          <span className="text-zinc-500">5 Min Contest</span>
        </div>

        {/* Contest details */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div>
            <p className="text-xs text-zinc-500">Prize Pool</p>
            <p className="mt-1 text-lg font-bold text-lime-400">0.1 SOL</p>
          </div>

          <div>
            <p className="text-xs text-zinc-500">Entry Fee</p>
            <p className="mt-1 font-semibold text-zinc-100">0.01 SOL</p>
          </div>

          <div>
            <p className="text-xs text-zinc-500">Total Spots</p>
            <p className="mt-1 font-semibold text-zinc-100">10</p>
          </div>
        </div>

        {/* Contest occupancy */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">4/10 spots filled</span>

            <span className="font-medium text-lime-400">6 spots left</span>
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full w-[40%] rounded-full bg-lime-400" />
          </div>
        </div>
      </div>

      {/* Contest footer */}
      <div className="shrink-0 border-t border-zinc-800 p-5">
        <div className="mb-4 flex items-center justify-between text-xs">
          <span className="text-zinc-500">Starts in</span>

          <span className="font-semibold tabular-nums text-amber-400">
            02:45
          </span>
        </div>

        <button
          type="button"
          className="h-10 w-full cursor-pointer rounded-lg bg-lime-400 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
        >
          Join Contest
        </button>
      </div>
    </article>
  );
};

export default ContestCard;
