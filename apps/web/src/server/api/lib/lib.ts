import { createHmac, timingSafeEqual } from "node:crypto";
import type { TPaymentQuote, TRunPaymentQuote } from "@coinclash/packages";
import { env } from "~/env";

/**
 * JSON with object keys sorted at every level, so a quote signs the same way
 * whatever order its keys arrive in after a round trip through the client.
 */
const canonicalStringify = (value: unknown): string =>
	JSON.stringify(value, (_key, val: unknown) =>
		val && typeof val === "object" && !Array.isArray(val)
			? Object.fromEntries(
					Object.entries(val).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
				)
			: val,
	);

export const signPaymentQuote = (input: TPaymentQuote | TRunPaymentQuote) => {
	const hmac = createHmac("sha256", env.PAYMENT_QUOTE_SECRET);

	hmac.update(canonicalStringify(input));

	return hmac.digest("hex");
};

export const verifyPaymentQuote = (
	quote: TPaymentQuote | TRunPaymentQuote,
	receivedSignature: string,
): boolean => {
	const isValidSignature = /^[a-fA-F0-9]{64}$/.test(receivedSignature);

	if (!isValidSignature) return false;

	const expectedSignature = signPaymentQuote(quote);

	const signatureBuffer = Buffer.from(expectedSignature, "hex");

	const expectedBuffer = Buffer.from(receivedSignature, "hex");

	if (signatureBuffer.length !== expectedBuffer.length) return false;

	return timingSafeEqual(signatureBuffer, expectedBuffer);
};
