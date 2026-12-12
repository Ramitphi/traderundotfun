import { createHmac, timingSafeEqual } from "node:crypto";
import type { IPaymentQuote } from "@coinclash/packages";
import { env } from "~/env";

export const signPaymentQuote = (input: IPaymentQuote) => {
	const hmac = createHmac("sha256", env.PAYMENT_QUOTE_SECRET);

	hmac.update(JSON.stringify(input));

	return hmac.digest("hex");
};

export const verifyPaymentQuote = (
	quote: IPaymentQuote,
	receivedSignature: string,
): boolean => {
	const isValidSignature = /^[a-fA-F0-9]{64}$/.test(receivedSignature);

	if (!isValidSignature) return false;

	const now = Date.now();

	const expectedSignature = signPaymentQuote(quote);

	const signatureBuffer = Buffer.from(expectedSignature, "hex");

	const expectedBuffer = Buffer.from(receivedSignature, "hex");

	if (signatureBuffer.length !== expectedBuffer.length) return false;

	const isSignatureValid = timingSafeEqual(signatureBuffer, expectedBuffer);

	const isExpired = now >= quote.expiresAt;

	if (isSignatureValid && !isExpired) return true;

	return false;
};
