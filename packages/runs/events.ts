import { type IRunTimeline, rankAt } from "./scoring";

export type TRunEvent =
  | { type: "PUMP" | "DUMP"; tick: number; tokenId: string; movePct: number }
  | { type: "RUGGED"; tick: number; tokenId: string }
  | { type: "LEAD"; tick: number; entryId: string; points: number }
  | { type: "CLIMB"; tick: number; entryId: string; from: number; to: number }
  | { type: "TAKE_PROFIT"; tick: number; entryId: string; tokenId: string }
  | { type: "SWAP"; tick: number; entryId: string; tokenId: string };

/** A one-tick move this large is worth calling out in the feed. */
const BIG_MOVE_PCT = 4;

/** A squad has to jump at least this many places in one tick to be called out. */
const BIG_CLIMB = 3;

export interface IMoveRecord {
  entryId: string;
  tokenId: string;
  tick: number;
  type: "TAKE_PROFIT" | "SWAP";
}

/**
 * The match-centre feed: everything notable that happened in a Run so far,
 * newest first. Built from the same timeline the leaderboard uses.
 */
export const buildRunEvents = (
  timeline: IRunTimeline,
  moves: readonly IMoveRecord[] = [],
): TRunEvent[] => {
  const events: TRunEvent[] = [];

  let previousRanks = rankAt(timeline.entries, 0);
  let leader: string | null = null;

  for (let tick = 1; tick <= timeline.tick; tick++) {
    for (const token of timeline.tokens) {
      if (token.ruggedAt === tick) {
        events.push({ type: "RUGGED", tick, tokenId: token.id });
        continue;
      }

      if (token.ruggedAt !== null && token.ruggedAt < tick) continue;

      const movePct = (token.pct[tick] ?? 0) - (token.pct[tick - 1] ?? 0);

      if (Math.abs(movePct) >= BIG_MOVE_PCT) {
        events.push({
          type: movePct > 0 ? "PUMP" : "DUMP",
          tick,
          tokenId: token.id,
          movePct: Math.round(movePct * 10) / 10,
        });
      }
    }

    const ranks = rankAt(timeline.entries, tick);

    for (const entry of timeline.entries) {
      const from = previousRanks.get(entry.id) ?? 0;
      const to = ranks.get(entry.id) ?? 0;

      if (to === 1 && entry.id !== leader && (entry.totals[tick] ?? 0) !== 0) {
        leader = entry.id;
        events.push({
          type: "LEAD",
          tick,
          entryId: entry.id,
          points: entry.totals[tick] ?? 0,
        });
      } else if (from - to >= BIG_CLIMB) {
        events.push({ type: "CLIMB", tick, entryId: entry.id, from, to });
      }
    }

    previousRanks = ranks;
  }

  for (const move of moves) {
    if (move.tick <= timeline.tick) events.push({ ...move });
  }

  return events.sort((a, b) => b.tick - a.tick);
};
