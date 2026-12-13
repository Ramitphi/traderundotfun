import { RUN_RULES } from "../constants/runs";
import type { ISquadPick } from "./squad";

const BOT_NAMES = [
  "Degen Dan",
  "Paper Hands Pete",
  "Diamond Dee",
  "Chart Wizard",
  "Ape Capital",
  "Sir Buys-the-Top",
  "Liquidity Lou",
  "Rug Radar",
  "Candle Whisperer",
  "Exit Liquidity Eddie",
  "Alpha Annie",
  "Bag Holder Bob",
];

/** Small seeded random generator, so a Run's bots are the same every time they are built. */
const seededRandom = (seed: string) => {
  let state = 2166136261;

  for (let index = 0; index < seed.length; index++) {
    state ^= seed.charCodeAt(index);
    state = Math.imul(state, 16777619);
  }

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

export interface IBotSquad {
  name: string;
  picks: ISquadPick[];
}

/**
 * Drafts house squads so a Run always has opponents. Each bot picks five
 * random tokens that fit the heat budget, then a random Captain and Short.
 */
export const draftBotSquads = (
  board: readonly { id: string; heat: number }[],
  count: number,
  seed: string,
  heatBudget: number = RUN_RULES.heatBudget,
): IBotSquad[] => {
  const random = seededRandom(seed);
  const { squadSize } = RUN_RULES;

  if (board.length < squadSize) return [];

  const cheapestFirst = [...board].sort((a, b) => a.heat - b.heat);
  const squads: IBotSquad[] = [];

  for (let bot = 0; bot < count; bot++) {
    const chosen: { id: string; heat: number }[] = [];
    let heat = 0;

    const pool = [...board].sort(() => random() - 0.5);

    for (const token of pool) {
      if (chosen.length === squadSize) break;

      const slotsAfter = squadSize - chosen.length - 1;

      // Leave room for the cheapest tokens still needed to fill the squad.
      const reserve = cheapestFirst
        .filter((other) => other.id !== token.id && !chosen.includes(other))
        .slice(0, slotsAfter)
        .reduce((sum, other) => sum + other.heat, 0);

      if (heat + token.heat + reserve <= heatBudget) {
        chosen.push(token);
        heat += token.heat;
      }
    }

    if (chosen.length < squadSize) continue;

    const captain = Math.floor(random() * squadSize);
    let short = Math.floor(random() * (squadSize - 1));
    if (short >= captain) short += 1;

    squads.push({
      name: BOT_NAMES[bot % BOT_NAMES.length] ?? `Bot ${bot + 1}`,
      picks: chosen.map((token, index) => ({
        runTokenId: token.id,
        role: index === captain ? "CAPTAIN" : index === short ? "SHORT" : "NONE",
      })),
    });
  }

  return squads;
};
