import { createHmac, timingSafeEqual } from "node:crypto";
import type { TPaymentQuote } from "@coinclash/packages";
import { env } from "~/env";

export const signPaymentQuote = (input: TPaymentQuote) => {
	const hmac = createHmac("sha256", env.PAYMENT_QUOTE_SECRET);

	hmac.update(JSON.stringify(input));

	return hmac.digest("hex");
};

export const verifyPaymentQuote = (
	quote: TPaymentQuote,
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
