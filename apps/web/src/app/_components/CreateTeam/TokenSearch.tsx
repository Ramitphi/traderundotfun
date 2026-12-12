"use client";

const TokenSearch = () => {
	return (
		<input
			aria-label="Search tokens"
			className="mt-4 h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 text-sm text-white transition-colors outline-none placeholder:text-zinc-500 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/20"
			placeholder="Search tokens by name or symbol..."
			type="search"
		/>
	);
};

export default TokenSearch;
