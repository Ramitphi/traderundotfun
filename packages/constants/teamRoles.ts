import z from "zod";

export const TEAM_ROLES = [
  "ALPHA",
  "MOONSHOT",
  "ANCHOR",
  "HEDGE",
  "VOLUME_HUNTER",
  "SNIPER",
  "NARRATIVE",
] as const;

export type TTeamRole = (typeof TEAM_ROLES)[number];

export const teamRoleSchema = z.enum(TEAM_ROLES);

export interface ITeamRoleConfig {
  value: TTeamRole;
  label: string;
  /** One line shown on the role slot. */
  tagline: string;
  /** What earns this role points each tick. */
  scoresOn: string;
  /** What a good pick for this role looks like. */
  goodFit: string;
  risk: string;
}

export const TEAM_ROLE_CONFIG: Record<TTeamRole, ITeamRoleConfig> = {
  ALPHA: {
    value: "ALPHA",
    label: "Alpha",
    tagline: "Your conviction pick. Every point counts double.",
    scoresOn: "Standard price points, doubled",
    goodFit: "The token you are most sure about",
    risk: "Losses are doubled too",
  },
  MOONSHOT: {
    value: "MOONSHOT",
    label: "Moonshot",
    tagline: "Only gains count, with a big bonus past +15%.",
    scoresOn: "Upside only: 3 pts per 1% gain, +25 for a +15% hour",
    goodFit: "Memecoins and fresh launches",
    risk: "−25 if it crashes 10% or more in an hour",
  },
  ANCHOR: {
    value: "ANCHOR",
    label: "Anchor",
    tagline: "Rewards calm, steady green hours.",
    scoresOn: "Small moves and green hours; big swings either way cost points",
    goodFit: "SOL, bluechips, stock tokens",
    risk: "Low ceiling",
  },
  HEDGE: {
    value: "HEDGE",
    label: "Hedge",
    tagline: "You win when this token falls.",
    scoresOn: "Standard price points, reversed",
    goodFit: "Overheated tokens due a pullback",
    risk: "Loses points while it keeps pumping",
  },
  VOLUME_HUNTER: {
    value: "VOLUME_HUNTER",
    label: "Volume Hunter",
    tagline: "Price doesn't matter, activity does.",
    scoresOn: "Volume above the token's normal level, +12 for a 3x spike",
    goodFit: "Tokens with news or a catalyst coming",
    risk: "Scores nothing in a quiet market",
  },
  SNIPER: {
    value: "SNIPER",
    label: "Sniper",
    tagline: "Waits for the breakout.",
    scoresOn: "Breakouts only: +15 for a new 24h high, +10 for a +5% hour",
    goodFit: "Tokens pressing against resistance",
    risk: "Often scores nothing",
  },
  NARRATIVE: {
    value: "NARRATIVE",
    label: "Narrative",
    tagline: "Rides its whole sector.",
    scoresOn: "Its sector beating the market, +3 when it leads its sector",
    goodFit: "The leader of a hot theme (AI, DeFi, memes)",
    risk: "Drags when the whole sector cools",
  },
};
