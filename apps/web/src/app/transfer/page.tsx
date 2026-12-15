import TransferForm from "../_components/Transfer/TransferForm";

export const metadata = {
	title: "Transfer SOL · trade.run",
};

export default function TransferPage() {
	return (
		<div className="mx-auto w-full max-w-xl px-4 py-10">
			<TransferForm />
		</div>
	);
}
