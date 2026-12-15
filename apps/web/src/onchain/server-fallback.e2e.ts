/**
 * The safety rule: with on-chain settings missing, or Solana unreachable, the
 * scheduled Lobby and Daily still open, free and with house bots, exactly as
 * before. Run by onchain/scripts/server-e2e.sh against its throwaway database.
 */
import {
	ensureScheduledRuns,
	getRunBoard,
	listRuns,
} from "~/server/api/services/run.service";
import { db } from "~/server/db";

const check = (condition: unknown, message: string) => {
	if (!condition) throw new Error(`FAILED: ${message}`);
	console.log(`  ok - ${message}`);
};

const main = async () => {
	const mode = process.env.FALLBACK_MODE ?? "unknown";

	if (!process.env.DATABASE_URL?.includes("localhost")) {
		throw new Error("Refusing to run against a non-local database");
	}

	// Start from no open scheduled Runs, so this process creates them.
	await db.run.deleteMany({
		where: { slotKey: { not: null }, endsAt: { gt: new Date() } },
	});

	const started = Date.now();
	await ensureScheduledRuns();
	const seconds = (Date.now() - started) / 1000;

	const runs = await db.run.findMany({
		where: { slotKey: { not: null }, endsAt: { gt: new Date() } },
	});

	check(
		runs.some(({ format }) => format === "LOBBY") &&
			runs.some(({ format }) => format === "DAILY"),
		`${mode}: a Lobby and a Daily still open`,
	);
	check(
		!runs.some(({ slotKey }) => slotKey?.startsWith("LOBBY-PAID:")),
		`${mode}: no paid Lobby is offered`,
	);
	check(
		runs.every(
			({ entryFeeLamports, onchainAddress }) =>
				entryFeeLamports === 0n && onchainAddress === null,
		),
		`${mode}: they open free and off-chain, so house bots fill them at the bell`,
	);
	check(seconds < 40, `${mode}: opening them took ${seconds.toFixed(1)}s`);

	const board = await getRunBoard(runs[0]?.id ?? "");
	check(board.onchain === null, `${mode}: the Run page shows no Solana panels`);

	// Only the Runs this process opened: paid test Runs from earlier may still be listed.
	const ids = new Set(runs.map(({ id }) => id));
	const listed = (await listRuns(null)).filter(({ id }) => ids.has(id));
	check(
		listed.length === runs.length &&
			listed.every(({ entryFeeLamports }) => entryFeeLamports === "0"),
		`${mode}: the Runs page lists them as free`,
	);

	await db.$disconnect();
};

main().catch(async (error) => {
	console.error(error);
	await db.$disconnect();
	process.exit(1);
});
