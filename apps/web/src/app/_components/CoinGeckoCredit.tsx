/** CoinGecko attribution, worded as their attribution guide asks. */
export const COINGECKO_API_URL =
	"https://www.coingecko.com/en/api?utm_source=traderun.fun&utm_medium=referral";

const CoinGeckoCredit = ({
	prefix = "Powered by",
	className = "",
}: {
	prefix?: string;
	className?: string;
}) => (
	<span className={className}>
		{prefix}{" "}
		<a
			className="text-ink hover:text-accent font-semibold"
			href={COINGECKO_API_URL}
			rel="noreferrer"
			target="_blank"
		>
			CoinGecko API
		</a>
	</span>
);

export default CoinGeckoCredit;
