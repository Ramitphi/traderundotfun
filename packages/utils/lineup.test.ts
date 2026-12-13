import { describe, expect, test } from "bun:test";
import type { TTeamPick } from "../types/teams";
import { validateLineup } from "./lineup";

const MINI: TTeamPick[] = [
  { tokenId: "bonk", role: "ALPHA" },
  { tokenId: "dogwifcoin", role: "MOONSHOT" },
  { tokenId: "solana", role: "ANCHOR" },
  { tokenId: "jupiter", role: "HEDGE" },
  { tokenId: "raydium", role: "VOLUME_HUNTER" },
];

describe("validateLineup", () => {
  test("accepts a full MINI lineup in any order", () => {
    expect(validateLineup("MINI", MINI)).toBeNull();
    expect(validateLineup("MINI", [...MINI].reverse())).toBeNull();
  });

  test("accepts a full VOLLEY lineup", () => {
    expect(
      validateLineup("VOLLEY", [
        ...MINI,
        { tokenId: "pyth-network", role: "SNIPER" },
        { tokenId: "render-token", role: "NARRATIVE" },
      ]),
    ).toBeNull();
  });

  test("rejects FULL while it is unavailable", () => {
    expect(validateLineup("FULL", MINI)).toMatch(/not available/);
  });

  test("rejects a short lineup", () => {
    expect(validateLineup("MINI", MINI.slice(0, 4))).toMatch(/exactly 5/);
  });

  test("rejects a role that is not in the format", () => {
    const picks = [...MINI.slice(0, 4), { tokenId: "raydium", role: "SNIPER" as const }];
    expect(validateLineup("MINI", picks)).toMatch(/not a role in MINI/);
  });

  test("rejects a role used twice", () => {
    const picks = [...MINI.slice(0, 4), { tokenId: "raydium", role: "ALPHA" as const }];
    expect(validateLineup("MINI", picks)).toMatch(/only be filled once/);
  });

  test("rejects a token used twice", () => {
    const picks = [...MINI.slice(0, 4), { tokenId: "bonk", role: "VOLUME_HUNTER" as const }];
    expect(validateLineup("MINI", picks)).toMatch(/token can only be picked once/);
  });
});
