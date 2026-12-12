"use client";

import { useSolanaTokens } from "~/app/_hooks/useSolanaTokens";
import MarketCard from "./MarketCard";
import MarketCardSkeleton from "./MarketCardSkeleton";

const MarketPage = () => {
  const {
    data,
    fetchNextPage,
    isLoading,
    isError,
    isFetchingNextPage,
    refetch,
  } = useSolanaTokens();

  const solanaTokens = data?.pages.flatMap(({ tokens }) => tokens) ?? [];

  const skeletonIds = Array.from(
    { length: 20 },
    (_, i) => `market-skeleton-${i + 1}`,
  );
  return (
    <section>
      <div className="mx-auto w-full max-w-[1600px] px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            Explore Markets
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Discover the Solana ecosystem.
          </p>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {skeletonIds.map((id) => (
              <MarketCardSkeleton key={id} />
            ))}
          </div>
        ) : isError && solanaTokens.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24">
            <h3 className="text-lg font-semibold text-white">
              Unable to load markets
            </h3>

            <p className="text-sm text-zinc-500">
              Something went wrong. Please try again.
            </p>

            <button
              className="rounded-lg bg-zinc-800 px-5 py-2 text-sm text-white hover:bg-zinc-700"
              onClick={() => refetch()}
              type="button"
            >
              Try Again
            </button>
          </div>
        ) : solanaTokens.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {solanaTokens.map((token) => (
              <MarketCard key={token.id} token={token} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24">
            <h3 className="text-lg font-semibold text-white">
              No tokens found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              No market data is available right now.
            </p>
          </div>
        )}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 pb-10">
        <button
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:border-lime-400 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
          type="button"
        >
          {isFetchingNextPage ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-zinc-600 border-t-lime-400" />
              Loading tokens...
            </>
          ) : (
            <>
              Load more tokens
              <span>↓</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default MarketPage;
