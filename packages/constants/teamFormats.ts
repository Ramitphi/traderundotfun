import type { TTeamRole } from "./teamRoles";

export interface ITeamFormatConfig {
  value: "MINI" | "VOLLEY" | "FULL";
  label: string;
  tokenLimit: number;
  /** One slot per role, in display order. Empty while the format is unavailable. */
  roles: readonly TTeamRole[];
  isAvailable: boolean;
}

export const TEAM_FORMAT_CONFIG = {
  MINI: {
    value: "MINI",
    label: "mini",
    tokenLimit: 5,
    roles: ["ALPHA", "MOONSHOT", "ANCHOR", "HEDGE", "VOLUME_HUNTER"],
    isAvailable: true,
  },

  VOLLEY: {
    value: "VOLLEY",
    label: "volley",
    tokenLimit: 7,
    roles: [
      "ALPHA",
      "MOONSHOT",
      "ANCHOR",
      "HEDGE",
      "VOLUME_HUNTER",
      "SNIPER",
      "NARRATIVE",
    ],
    isAvailable: true,
  },

  FULL: {
    value: "FULL",
    label: "full",
    tokenLimit: 11,
    roles: [],
    isAvailable: false,
  },
} as const satisfies Record<ITeamFormatConfig["value"], ITeamFormatConfig>;
