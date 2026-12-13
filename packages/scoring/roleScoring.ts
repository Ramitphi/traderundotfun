import type { TTeamRole } from "../constants/teamRoles";

/**
 * What happened to one token during one scoring tick (one hour by default).
 * The scoring job builds this from price and volume snapshots.
 */
export interface ITokenTick {
  /** Percent price change over the tick, e.g. 4.2 for +4.2%. */
  priceChangePct: number;
  /**
   * Volume during the tick divided by the token's normal volume for a tick
   * (1 = normal, 3 = three times normal). Null when there is no baseline yet.
   */
  volumeRatio: number | null;
  /** The tick closed above the token's previous 24h high. */
  madeNewHigh: boolean;
  /** Average percent change of the token's sector over the tick. Null when unknown. */
  sectorChangePct: number | null;
  /** Average percent change of the whole contest board over the tick. */
  marketChangePct: number;
}

export const SCORING_RULES = {
  /** Points per 1% price move in the standard score. */
  pointsPerPct: 2,
  /** Bonus for a +5% hour (a "pump"). */
  pumpPct: 5,
  pumpBonus: 8,
  /** Penalty for a −10% hour (a "rug"). */
  rugPct: -10,
  rugPenalty: 15,

  moonshotPointsPerPct: 3,
  moonshotBonusPct: 15,
  moonshotBonus: 25,
  moonshotCrashPenalty: 25,

  anchorBase: 4,
  anchorSwingPenaltyPerPct: 1.5,
  anchorFloor: -10,
  anchorGreenBonus: 2,

  volumePointsPerExtraX: 4,
  volumeMaxPoints: 20,
  volumeSpikeRatio: 3,
  volumeSpikeBonus: 12,

  sniperNewHighBonus: 15,
  sniperPumpBonus: 10,

  narrativePointsPerPct: 2,
  narrativeLeaderBonus: 3,
  narrativeCap: 20,

  /** No single pick can score more than this in one tick, before the Alpha multiplier. */
  maxTickPoints: 50,
  alphaMultiplier: 2,
} as const;

const R = SCORING_RULES;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const capTick = (points: number) =>
  clamp(points, -R.maxTickPoints, R.maxTickPoints);

/** Rounds to one decimal and turns -0 into 0. */
const round1 = (value: number) => Math.round(value * 10) / 10 + 0;

/** The base score: 2 points per 1%, +8 for a pump, −15 for a rug. */
export const standardPoints = (priceChangePct: number) => {
  let points = R.pointsPerPct * priceChangePct;

  if (priceChangePct >= R.pumpPct) points += R.pumpBonus;
  if (priceChangePct <= R.rugPct) points -= R.rugPenalty;

  return points;
};

const ROLE_SCORERS: Record<TTeamRole, (tick: ITokenTick) => number> = {
  ALPHA: ({ priceChangePct }) =>
    capTick(standardPoints(priceChangePct)) * R.alphaMultiplier,

  MOONSHOT: ({ priceChangePct }) => {
    if (priceChangePct <= R.rugPct) return -R.moonshotCrashPenalty;
    if (priceChangePct <= 0) return 0;

    let points = R.moonshotPointsPerPct * priceChangePct;
    if (priceChangePct >= R.moonshotBonusPct) points += R.moonshotBonus;

    return points;
  },

  ANCHOR: ({ priceChangePct }) => {
    const swing = R.anchorBase - R.anchorSwingPenaltyPerPct * Math.abs(priceChangePct);
    const green = priceChangePct > 0 ? R.anchorGreenBonus : 0;

    return clamp(swing, R.anchorFloor, R.anchorBase) + green;
  },

  HEDGE: ({ priceChangePct }) => standardPoints(-priceChangePct),

  VOLUME_HUNTER: ({ volumeRatio }) => {
    if (volumeRatio === null || volumeRatio <= 1) return 0;

    let points = Math.min(
      R.volumeMaxPoints,
      R.volumePointsPerExtraX * (volumeRatio - 1),
    );
    if (volumeRatio >= R.volumeSpikeRatio) points += R.volumeSpikeBonus;

    return points;
  },

  SNIPER: ({ priceChangePct, madeNewHigh }) => {
    let points = 0;

    if (madeNewHigh) points += R.sniperNewHighBonus;
    if (priceChangePct >= R.pumpPct) points += R.sniperPumpBonus;

    return points;
  },

  NARRATIVE: ({ priceChangePct, sectorChangePct, marketChangePct }) => {
    if (sectorChangePct === null) return 0;

    let points = R.narrativePointsPerPct * (sectorChangePct - marketChangePct);
    if (priceChangePct > sectorChangePct) points += R.narrativeLeaderBonus;

    return clamp(points, -R.narrativeCap, R.narrativeCap);
  },
};

/** Points one pick earns in one tick, given the role it was placed in. */
export const scoreRoleTick = (role: TTeamRole, tick: ITokenTick): number => {
  const points = ROLE_SCORERS[role](tick);

  // Alpha is already capped before its multiplier.
  return round1(role === "ALPHA" ? points : capTick(points));
};

/** Points a whole lineup earns in one tick. Picks with no tick data score 0. */
export const scoreLineupTick = (
  picks: readonly { tokenId: string; role: TTeamRole }[],
  ticks: ReadonlyMap<string, ITokenTick>,
): number => {
  const total = picks.reduce((sum, { tokenId, role }) => {
    const tick = ticks.get(tokenId);
    return tick ? sum + scoreRoleTick(role, tick) : sum;
  }, 0);

  return round1(total);
};
