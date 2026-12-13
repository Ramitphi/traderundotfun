import Link from "next/link";
import ConnectBtn from "./ConnectBtn";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950">
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6">
        <Link
          className="text-2xl font-bold tracking-tighter text-white"
          href="/"
        >
          trade<span className="text-lime-400">.run</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {/* <Link
						className="text-sm font-medium text-white hover:text-lime-400"
						href="/"
					>
						Markets
					</Link> */}

          <Link
            className="text-sm font-medium text-zinc-400 hover:text-white"
            href="/contests"
          >
            Contests
          </Link>

          <Link
            className="text-sm font-medium text-zinc-400 hover:text-white"
            href="/teams"
          >
            My Teams
          </Link>

          <Link
            className="text-sm font-medium text-zinc-400 hover:text-white"
            href="/create-team"
          >
            Create Teams
          </Link>

          {/* <Link
						className="text-sm font-medium text-zinc-400 hover:text-white"
						href="/leaderboard"
					>
						Leaderboard
					</Link> */}
        </div>

        <ConnectBtn />
      </nav>
    </header>
  );
};
