export const formatPrice = (price: number | null) => {
	return price === null
		? "-"
		: price.toLocaleString("en-US", {
				maximumFractionDigits: 12,
			});
};

export const formatCompact = (data: number | null) => {
	return data === null
		? "-"
		: new Intl.NumberFormat("en-US", {
				notation: "compact",
				style: "currency",
				currency: "USD",
				maximumFractionDigits: 2,
			}).format(data);
};

export const truncateAdd = (add: string | null) => {
	if (!add) return "...";

	return `${add.slice(0, 4)}...${add.slice(-4)}`;
};

export const formatPercentage = (val: number | null): string => {
	if (val === null) return "N/A";

	return `${val > 0 ? "+" : "-"}${val.toFixed(2)}%`;
};
