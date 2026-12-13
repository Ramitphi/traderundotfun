import { TEAM_FORMAT_CONFIG } from "../constants/teamFormats";
import { TEAM_ROLE_CONFIG } from "../constants/teamRoles";
import type { TTeamFormat, TTeamPick } from "../types/teams";

/**
 * Checks a lineup against its format: the format is open, every role slot of
 * the format is filled exactly once, and no token is used twice.
 *
 * Returns a message for the first problem found, or null when the lineup is valid.
 */
export const validateLineup = (
  format: TTeamFormat,
  picks: readonly TTeamPick[],
): string | null => {
  const config = TEAM_FORMAT_CONFIG[format];

  if (!config.isAvailable) {
    return `${format} format is not available yet`;
  }

  const roles: readonly string[] = config.roles;

  if (picks.length !== roles.length) {
    return `${format} needs exactly ${roles.length} tokens`;
  }

  const seenRoles = new Set<string>();
  const seenTokens = new Set<string>();

  for (const { role, tokenId } of picks) {
    if (!roles.includes(role)) {
      return `${TEAM_ROLE_CONFIG[role].label} is not a role in ${format}`;
    }

    if (seenRoles.has(role)) {
      return `${TEAM_ROLE_CONFIG[role].label} can only be filled once`;
    }

    if (seenTokens.has(tokenId)) {
      return "Each token can only be picked once";
    }

    seenRoles.add(role);
    seenTokens.add(tokenId);
  }

  return null;
};
