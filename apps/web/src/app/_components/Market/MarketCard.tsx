import type { TToken } from "@coinclash/packages";
import Image from "next/image";
import { formatCompact, formatPrice } from "~/app/_utils/helpers";

interface Props {
  token: TToken;
}

const MarketCard = ({ token }: Props) => {
  const change = token.price_change_percentage_24h;
  const isPositive = change !== null && change >= 0;

  const metrics = [
    { label: "Market Cap", value: formatCompact(token.market_cap) },
    { label: "24h Volume", value: formatCompact(token.total_volume) },
    { label: "All-time high", value: formatCompact(token.ath) },
    { label: "All-time low", value: formatCompact(token.atl) },
  ];

  const progress =
    token.current_price !== null &&
    token.high_24h !== null &&
    token.low_24h !== null &&
    token.high_24h > token.low_24h
      ? Math.max(
          0,
          Math.min(
            100,
            ((token.current_price - token.low_24h) /
              (token.high_24h - token.low_24h)) *
              100,
          ),
        )
      : null;

  return (
    <article className="min-w-0 rounded-xl border border-zinc-800 bg-[#111113] p-5 transition-all duration-200 hover:border-zinc-600">
      <div className="flex items-center gap-3">
        <Image
          src={token.image}
          alt={token.name}
          width={42}
          height={42}
          className="shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-white">
            {token.name}
          </h3>

          <p className="mt-1 text-xs uppercase text-zinc-500">{token.symbol}</p>
        </div>

        <span className="shrink-0 rounded-md bg-zinc-800/60 px-2 py-1 text-xs text-zinc-400">
          #{token.market_cap_rank ?? "—"}
        </span>
      </div>

      {/* Token Price */}
      <div className="mt-6">
        <span className="text-xs text-zinc-500">Current Price</span>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-white tabular-nums">
            {formatPrice(token.current_price)}
          </h2>

          <span
            className={`whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ${
              change === null
                ? "bg-zinc-800 text-zinc-400"
                : isPositive
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-red-500/10 text-red-400"
            }`}
          >
            {change === null
              ? "—"
              : `${isPositive ? "+" : ""}${change.toFixed(2)}%`}
          </span>
        </div>
      </div>

      {/* Market Statistics */}
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-zinc-800 pt-5">
        {metrics.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <p className="text-xs text-zinc-500">{label}</p>

            <p className="mt-1.5 text-sm font-medium text-zinc-100 tabular-nums">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Trading Range */}
      <div className="mt-6 rounded-lg bg-white/3 p-3">
        <p className="text-xs text-zinc-500">24h Trading Range</p>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-zinc-800">
          {progress !== null && (
            <div
              className="h-full rounded-full bg-lime-400"
              style={{ width: `${progress}%` }}
            />
          )}
        </div>

        <div className="mt-3 flex justify-between gap-2 text-xs text-zinc-400 tabular-nums">
          <span>{formatPrice(token.low_24h)}</span>
          <span>{formatPrice(token.high_24h)}</span>
        </div>
      </div>
    </article>
  );
};

export default MarketCard;
