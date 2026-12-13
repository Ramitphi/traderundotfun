"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDebounce } from "~/app/_hooks/useDebounce";

const TokenSearch = () => {
	const searchParams = useSearchParams();

	const params = searchParams.get("search");

	const [search, setSearch] = useState(params ?? "");

	const { debouncedVal } = useDebounce({ delay: 300, value: search });

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);

		const val = params.get("search") ?? "";

		const trimmedVal = debouncedVal.trim();

		if (val === trimmedVal) return;

		if (trimmedVal) {
			params.set("search", trimmedVal);
		} else {
			params.delete("search");
		}

		const currPathname = window.location.pathname;

		const queryString = params.toString();

		const updatedUrl = queryString
			? `${currPathname}?${queryString}`
			: currPathname;

		window.history.replaceState(null, "", updatedUrl);
	}, [debouncedVal]);

	return (
		<input
			aria-label="Search tokens"
			className="mt-4 h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 text-sm text-white transition-colors outline-none placeholder:text-zinc-500 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/20 [&::-webkit-search-cancel-button]:appearance-none"
			onChange={(e) => setSearch(e.target.value)}
			placeholder="Search tokens by name or symbol..."
			type="search"
			value={search}
		/>
	);
};

export default TokenSearch;
