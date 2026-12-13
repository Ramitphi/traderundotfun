import { describe, expect, test } from "bun:test";
import {
  type ITokenTick,
  scoreLineupTick,
  scoreRoleTick,
  standardPoints,
} from "./roleScoring";

const tick = (overrides: Partial<ITokenTick> = {}): ITokenTick => ({
  priceChangePct: 0,
  volumeRatio: 1,
  madeNewHigh: false,
  sectorChangePct: 0,
  marketChangePct: 0,
  ...overrides,
});

describe("standardPoints", () => {
  test("2 points per 1%", () => {
    expect(standardPoints(3)).toBe(6);
    expect(standardPoints(-2)).toBe(-4);
  });

  test("pump bonus at +5%", () => {
    expect(standardPoints(5)).toBe(18);
  });

  test("rug penalty at -10%", () => {
    expect(standardPoints(-10)).toBe(-35);
  });
});

describe("ALPHA", () => {
  test("doubles the standard score", () => {
    expect(scoreRoleTick("ALPHA", tick({ priceChangePct: 3 }))).toBe(12);
    expect(scoreRoleTick("ALPHA", tick({ priceChangePct: -3 }))).toBe(-12);
  });

  test("is capped before doubling", () => {
    expect(scoreRoleTick("ALPHA", tick({ priceChangePct: 40 }))).toBe(100);
    expect(scoreRoleTick("ALPHA", tick({ priceChangePct: -40 }))).toBe(-100);
  });
});

describe("MOONSHOT", () => {
  test("ignores small drops", () => {
    expect(scoreRoleTick("MOONSHOT", tick({ priceChangePct: -6 }))).toBe(0);
  });

  test("3 points per 1% gain", () => {
    expect(scoreRoleTick("MOONSHOT", tick({ priceChangePct: 4 }))).toBe(12);
  });

  test("bonus past +15%, then capped", () => {
    expect(scoreRoleTick("MOONSHOT", tick({ priceChangePct: 15 }))).toBe(50);
    expect(scoreRoleTick("MOONSHOT", tick({ priceChangePct: 30 }))).toBe(50);
  });

  test("crash penalty at -10%", () => {
    expect(scoreRoleTick("MOONSHOT", tick({ priceChangePct: -12 }))).toBe(-25);
  });
});

describe("ANCHOR", () => {
  test("a flat hour scores the base", () => {
    expect(scoreRoleTick("ANCHOR", tick({ priceChangePct: 0 }))).toBe(4);
  });

  test("a small green hour beats a small red hour", () => {
    const green = scoreRoleTick("ANCHOR", tick({ priceChangePct: 1 }));
    const red = scoreRoleTick("ANCHOR", tick({ priceChangePct: -1 }));
    expect(green).toBe(4.5);
    expect(red).toBe(2.5);
  });

  test("big swings either way cost points", () => {
    expect(scoreRoleTick("ANCHOR", tick({ priceChangePct: 10 }))).toBe(-8);
    expect(scoreRoleTick("ANCHOR", tick({ priceChangePct: -20 }))).toBe(-10);
  });
});

describe("HEDGE", () => {
  test("scores the reverse of the move", () => {
    expect(scoreRoleTick("HEDGE", tick({ priceChangePct: -3 }))).toBe(6);
    expect(scoreRoleTick("HEDGE", tick({ priceChangePct: 3 }))).toBe(-6);
  });

  test("a dump earns the pump bonus, a pump earns the rug penalty", () => {
    expect(scoreRoleTick("HEDGE", tick({ priceChangePct: -5 }))).toBe(18);
    expect(scoreRoleTick("HEDGE", tick({ priceChangePct: 10 }))).toBe(-35);
  });
});

describe("VOLUME_HUNTER", () => {
  test("price does not matter", () => {
    expect(
      scoreRoleTick(
        "VOLUME_HUNTER",
        tick({ priceChangePct: -8, volumeRatio: 2 }),
      ),
    ).toBe(4);
  });

  test("normal or missing volume scores nothing", () => {
    expect(scoreRoleTick("VOLUME_HUNTER", tick({ volumeRatio: 0.7 }))).toBe(0);
    expect(scoreRoleTick("VOLUME_HUNTER", tick({ volumeRatio: null }))).toBe(0);
  });

  test("3x spike bonus", () => {
    expect(scoreRoleTick("VOLUME_HUNTER", tick({ volumeRatio: 3 }))).toBe(20);
  });

  test("volume points are capped before the spike bonus", () => {
    expect(scoreRoleTick("VOLUME_HUNTER", tick({ volumeRatio: 20 }))).toBe(32);
  });
});

describe("SNIPER", () => {
  test("scores nothing without a breakout", () => {
    expect(scoreRoleTick("SNIPER", tick({ priceChangePct: 4 }))).toBe(0);
  });

  test("new high and pump stack", () => {
    expect(scoreRoleTick("SNIPER", tick({ madeNewHigh: true }))).toBe(15);
    expect(
      scoreRoleTick("SNIPER", tick({ madeNewHigh: true, priceChangePct: 6 })),
    ).toBe(25);
  });
});

describe("NARRATIVE", () => {
  test("scores its sector against the market", () => {
    expect(
      scoreRoleTick(
        "NARRATIVE",
        tick({ priceChangePct: 1, sectorChangePct: 3, marketChangePct: 1 }),
      ),
    ).toBe(4);
  });

  test("bonus for leading its sector", () => {
    expect(
      scoreRoleTick(
        "NARRATIVE",
        tick({ priceChangePct: 5, sectorChangePct: 3, marketChangePct: 1 }),
      ),
    ).toBe(7);
  });

  test("capped, and unknown sector scores nothing", () => {
    expect(
      scoreRoleTick(
        "NARRATIVE",
        tick({ sectorChangePct: -20, marketChangePct: 5 }),
      ),
    ).toBe(-20);
    expect(
      scoreRoleTick("NARRATIVE", tick({ sectorChangePct: null })),
    ).toBe(0);
  });
});

describe("scoreLineupTick", () => {
  test("sums picks and skips tokens without data", () => {
    const ticks = new Map([
      ["bonk", tick({ priceChangePct: 4 })],
      ["solana", tick({ priceChangePct: 0.5 })],
    ]);

    expect(
      scoreLineupTick(
        [
          { tokenId: "bonk", role: "ALPHA" }, // 16
          { tokenId: "solana", role: "ANCHOR" }, // 3.25 + 2 -> 5.3
          { tokenId: "missing", role: "HEDGE" }, // 0
        ],
        ticks,
      ),
    ).toBe(21.3);
  });
});
