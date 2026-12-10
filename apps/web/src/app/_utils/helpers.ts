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
