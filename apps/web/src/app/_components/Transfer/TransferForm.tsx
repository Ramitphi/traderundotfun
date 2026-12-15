"use client";

import { isAddress } from "@solana/kit";
import { type FormEvent, useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import {
	formatLamports,
	parseSolToLamports,
	RENT_EXEMPT_MIN_LAMPORTS,
	solToLamports,
	TRANSFER_FEE_LAMPORTS,
	TransferCancelledError,
	type TTransferStage,
	useSolTransfer,
} from "~/app/_hooks/useSolTransfer";
import { useTradeWallet } from "~/app/_hooks/useTradeWallet";
import { useWalletBalance } from "~/app/_hooks/useWalletBalance";
import { api } from "~/trpc/react";

type TStatus =
	| { kind: "idle" }
	| { kind: TTransferStage; signature?: string }
	| { kind: "success"; signature: string; amount: string }
	| { kind: "error"; message: string; signature?: string };

const explorerUrl = (signature: string) =>
	`https://explorer.solana.com/tx/${signature}?cluster=devnet`;

const INPUT =
	"border-edge bg-raised text-ink placeholder:text-mute focus:border-accent w-full border px-3 py-2.5 font-mono text-sm outline-none transition-colors disabled:opacity-50";

const SignatureLink = ({ signature }: { signature: string }) => (
	<a
		className="text-accent inline-flex max-w-full items-center gap-1.5 font-mono text-xs break-all hover:underline"
		href={explorerUrl(signature)}
		rel="noreferrer"
		target="_blank"
	>
		{signature}
		<FiExternalLink className="shrink-0" size={12} />
	</a>
);

const TransferForm = () => {
	const { address, isConnected, ready, connect } = useTradeWallet();

	const {
		data: balance,
		isLoading: isBalanceLoading,
		isError: isBalanceError,
	} = useWalletBalance();

	const { transferSol } = useSolTransfer();

	const utils = api.useUtils();

	const [recipient, setRecipient] = useState("");
	const [amount, setAmount] = useState("");
	const [status, setStatus] = useState<TStatus>({ kind: "idle" });

	const busy = status.kind === "signing" || status.kind === "confirming";

	const balanceLamports =
		typeof balance === "number" ? solToLamports(balance) : null;

	const maxLamports =
		balanceLamports !== null && balanceLamports > TRANSFER_FEE_LAMPORTS
			? balanceLamports - TRANSFER_FEE_LAMPORTS
			: 0n;

	const trimmedRecipient = recipient.trim();
	const lamports = amount ? parseSolToLamports(amount) : null;

	/** The first problem with the form as it stands, or null when it can be sent. */
	const validate = (): string | null => {
		if (!trimmedRecipient) return "Enter a recipient address.";
		if (!isAddress(trimmedRecipient)) return "Not a valid Solana address.";
		if (trimmedRecipient === address) return "You can't send SOL to yourself.";

		if (!amount) return "Enter an amount.";
		if (lamports === null) return "Enter a number with up to 9 decimals.";
		if (lamports <= 0n) return "Amount must be greater than 0.";

		if (balanceLamports === null) return "Balance is not loaded yet.";

		if (lamports + TRANSFER_FEE_LAMPORTS > balanceLamports) {
			return `Insufficient balance. You can send up to ${formatLamports(maxLamports)} SOL after the network fee.`;
		}

		const remaining = balanceLamports - lamports - TRANSFER_FEE_LAMPORTS;

		if (remaining > 0n && remaining < RENT_EXEMPT_MIN_LAMPORTS) {
			return `Leave at least ${formatLamports(RENT_EXEMPT_MIN_LAMPORTS)} SOL in your wallet, or send the max.`;
		}

		return null;
	};

	const validationError = validate();

	// Only nag about fields the user has started to fill in.
	const visibleError = recipient || amount ? validationError : null;

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault();

		if (validationError || lamports === null || busy) return;

		setStatus({ kind: "signing" });

		try {
			// A brand-new account must receive at least the rent-exempt minimum.
			const recipientBalance = await utils.wallet.getBalance.fetch(
				{ walletAddress: trimmedRecipient },
				{ staleTime: 0 },
			);

			if (
				recipientBalance === 0 &&
				lamports < RENT_EXEMPT_MIN_LAMPORTS
			) {
				setStatus({
					kind: "error",
					message: `This address has no SOL yet, so it must receive at least ${formatLamports(RENT_EXEMPT_MIN_LAMPORTS)} SOL.`,
				});
				return;
			}

			const signature = await transferSol({
				recipient: trimmedRecipient,
				lamports,
				onStage: (stage, sig) => setStatus({ kind: stage, signature: sig }),
			});

			setStatus({
				kind: "success",
				signature,
				amount: formatLamports(lamports),
			});
			setAmount("");
		} catch (error) {
			console.error(error);

			setStatus({
				kind: "error",
				message:
					error instanceof TransferCancelledError
						? error.message
						: error instanceof Error && error.message
							? error.message
							: "Transfer failed. Please try again.",
				signature:
					error && typeof error === "object" && "signature" in error
						? String(error.signature)
						: undefined,
			});
		}
	};

	if (!isConnected) {
		return (
			<section className="desk-panel">
				<h2 className="desk-head">
					<span>Transfer SOL</span>
					<span>Devnet</span>
				</h2>

				<div className="flex flex-col items-start gap-4 p-5">
					<p className="text-dim text-sm">
						Connect a wallet to send devnet SOL.
					</p>

					<button
						className="desk-btn desk-btn-primary"
						disabled={!ready}
						onClick={connect}
						type="button"
					>
						{ready ? "Connect wallet" : "Loading..."}
					</button>
				</div>
			</section>
		);
	}

	return (
		<section className="desk-panel">
			<h2 className="desk-head">
				<span>Transfer SOL</span>
				<span className="text-warn">Devnet only</span>
			</h2>

			<div className="border-line grid grid-cols-1 border-b sm:grid-cols-[1fr_auto]">
				<div className="flex min-w-0 flex-col gap-1 px-4 py-3">
					<span className="desk-label">From</span>
					<span className="text-ink truncate font-mono text-sm">
						{address}
					</span>
				</div>

				<div className="border-line flex flex-col gap-1 border-t px-4 py-3 sm:border-t-0 sm:border-l sm:text-right">
					<span className="desk-label">Available</span>
					<span className="text-ink font-mono text-lg font-semibold tabular-nums">
						{isBalanceLoading
							? "…"
							: isBalanceError
								? "Unavailable"
								: `${balance?.toFixed(4)} SOL`}
					</span>
				</div>
			</div>

			<form className="flex flex-col gap-4 p-4" onSubmit={handleSubmit}>
				<label className="flex flex-col gap-1.5">
					<span className="desk-label">Recipient address</span>
					<input
						autoComplete="off"
						className={INPUT}
						disabled={busy}
						onChange={(e) => setRecipient(e.target.value)}
						placeholder="Paste a Solana wallet address"
						spellCheck={false}
						value={recipient}
					/>
				</label>

				<label className="flex flex-col gap-1.5">
					<span className="flex items-center justify-between">
						<span className="desk-label">Amount (SOL)</span>
						<button
							className="desk-label hover:text-accent cursor-pointer disabled:pointer-events-none"
							disabled={busy || maxLamports === 0n}
							onClick={() => setAmount(formatLamports(maxLamports))}
							type="button"
						>
							Max
						</button>
					</span>
					<input
						className={INPUT}
						disabled={busy}
						inputMode="decimal"
						onChange={(e) => setAmount(e.target.value)}
						placeholder="0.00"
						value={amount}
					/>
					<span className="text-mute font-mono text-[11px]">
						Network fee ≈ {formatLamports(TRANSFER_FEE_LAMPORTS)} SOL
					</span>
				</label>

				{visibleError ? (
					<p className="text-down font-mono text-xs">{visibleError}</p>
				) : null}

				<button
					className="desk-btn desk-btn-primary w-full py-2.5"
					disabled={busy || validationError !== null}
					type="submit"
				>
					{status.kind === "signing"
						? "Approve in wallet…"
						: status.kind === "confirming"
							? "Confirming…"
							: "Transfer SOL"}
				</button>

				{status.kind === "confirming" && status.signature ? (
					<div className="border-line flex flex-col gap-1.5 border p-3">
						<span className="desk-label text-warn">Waiting for confirmation</span>
						<SignatureLink signature={status.signature} />
					</div>
				) : null}

				{status.kind === "success" ? (
					<div className="border-up/40 bg-up/5 flex flex-col gap-1.5 border p-3">
						<span className="text-up font-mono text-xs font-semibold uppercase tracking-wider">
							Sent {status.amount} SOL
						</span>
						<SignatureLink signature={status.signature} />
					</div>
				) : null}

				{status.kind === "error" ? (
					<div className="border-down/40 bg-down/5 flex flex-col gap-1.5 border p-3">
						<span className="text-down font-mono text-xs">{status.message}</span>
						{status.signature ? (
							<SignatureLink signature={status.signature} />
						) : null}
					</div>
				) : null}
			</form>
		</section>
	);
};

export default TransferForm;
