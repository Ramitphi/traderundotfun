import { describe, expect, test } from "bun:test";
import { draftBotSquads } from "./bots";
import { type ISquadPick, squadHeat, validateSquad } from "./squad";

const heat = new Map([
  ["a", 5],
  ["b", 10],
  ["c", 15],
  ["d", 20],
  ["e", 25],
  ["f", 40],
  ["g", 38],
]);

const squad = (ids: string[], captain = 0, short = 1): ISquadPick[] =>
  ids.map((runTokenId, index) => ({
    runTokenId,
    role: index === captain ? "CAPTAIN" : index === short ? "SHORT" : "NONE",
  }));

describe("validateSquad", () => {
  test("accepts five tokens under budget with a Captain and a Short", () => {
    const picks = squad(["a", "b", "c", "d", "e"]);

    expect(squadHeat(picks, heat)).toBe(75);
    expect(validateSquad(picks, heat)).toBeNull();
  });

  test("rejects the wrong number of tokens", () => {
    expect(validateSquad(squad(["a", "b", "c", "d"]), heat)).toMatch(/exactly 5/);
  });

  test("rejects a token that is not on the board", () => {
    expect(validateSquad(squad(["a", "b", "c", "d", "zzz"]), heat)).toMatch(/not on this board/);
  });

  test("rejects a repeated token", () => {
    expect(validateSquad(squad(["a", "b", "c", "d", "a"]), heat)).toMatch(/only be picked once/);
  });

  test("rejects a squad over the heat budget", () => {
    expect(validateSquad(squad(["c", "d", "e", "f", "g"]), heat)).toMatch(/38 heat over/);
  });

  test("needs exactly one Captain and one Short", () => {
    const picks = squad(["a", "b", "c", "d", "e"]);

    expect(
      validateSquad(picks.map((pick) => ({ ...pick, role: "NONE" as const })), heat),
    ).toMatch(/one Captain/);

    expect(validateSquad(squad(["a", "b", "c", "d", "e"], 0, 0), heat)).toMatch(/one Short/);
  });
});

describe("draftBotSquads", () => {
  const board = [...heat].map(([id, value]) => ({ id, heat: value }));

  test("every bot squad is valid", () => {
    const bots = draftBotSquads(board, 8, "run-1");

    expect(bots).toHaveLength(8);

    for (const bot of bots) {
      expect(validateSquad(bot.picks, heat)).toBeNull();
    }
  });

  test("the same seed drafts the same squads", () => {
    expect(draftBotSquads(board, 4, "run-1")).toEqual(draftBotSquads(board, 4, "run-1"));
    expect(draftBotSquads(board, 4, "run-1")).not.toEqual(draftBotSquads(board, 4, "run-2"));
  });

  test("a board too small for a squad drafts nobody", () => {
    expect(draftBotSquads(board.slice(0, 3), 4, "run-1")).toEqual([]);
  });
});
