const MarketCardSkeleton = () => (
  <div className="animate-pulse rounded-xl border border-zinc-800 bg-[#111113] p-5">
    <div className="flex items-center gap-3">
      <div className="size-11 rounded-full bg-zinc-800" />

      <div className="flex-1 space-y-2">
        <div className="h-4 w-24 rounded bg-zinc-800" />
        <div className="h-3 w-12 rounded bg-zinc-800" />
      </div>
    </div>

    <div className="mt-6 space-y-3">
      <div className="h-3 w-20 rounded bg-zinc-800" />
      <div className="h-7 w-32 rounded bg-zinc-800" />
      <div className="h-5 w-16 rounded bg-zinc-800" />
    </div>

    <div className="mt-5 grid grid-cols-2 gap-5 border-t border-zinc-800 pt-5">
      {["market-cap", "volume", "ath", "atl"].map((id) => (
        <div key={id} className="space-y-2">
          <div className="h-3 w-20 rounded bg-zinc-800" />
          <div className="h-4 w-16 rounded bg-zinc-800" />
        </div>
      ))}
    </div>

    <div className="mt-6 h-16 rounded-lg bg-zinc-800" />
  </div>
);

export default MarketCardSkeleton;
