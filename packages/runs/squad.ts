import { RUN_RULES } from "../constants/runs";
import type { TRunPickRole } from "../types/runs";

export interface ISquadPick {
  runTokenId: string;
  role: TRunPickRole;
}

/**
 * Checks a squad against a board: five different board tokens, within the heat
 * budget, with exactly one Captain and one Short.
 *
 * Returns a message for the first problem found, or null when the squad is valid.
 */
export const validateSquad = (
  picks: readonly ISquadPick[],
  heatByToken: ReadonlyMap<string, number>,
  heatBudget: number = RUN_RULES.heatBudget,
): string | null => {
  if (picks.length !== RUN_RULES.squadSize) {
    return `A squad needs exactly ${RUN_RULES.squadSize} tokens`;
  }

  const seen = new Set<string>();
  let heat = 0;

  for (const { runTokenId } of picks) {
    const tokenHeat = heatByToken.get(runTokenId);

    if (tokenHeat === undefined) return "That token is not on this board";
    if (seen.has(runTokenId)) return "Each token can only be picked once";

    seen.add(runTokenId);
    heat += tokenHeat;
  }

  if (heat > heatBudget) {
    return `Squad is ${heat - heatBudget} heat over the ${heatBudget} budget`;
  }

  const count = (role: TRunPickRole) =>
    picks.filter((pick) => pick.role === role).length;

  if (count("CAPTAIN") !== 1) return "Pick exactly one Captain";
  if (count("SHORT") !== 1) return "Pick exactly one Short";

  return null;
};

export const squadHeat = (
  picks: readonly ISquadPick[],
  heatByToken: ReadonlyMap<string, number>,
) => picks.reduce((sum, { runTokenId }) => sum + (heatByToken.get(runTokenId) ?? 0), 0);
