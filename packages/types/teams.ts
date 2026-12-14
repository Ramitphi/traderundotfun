import z from "zod";
import { type TTeamRole, teamRoleSchema } from "../constants/teamRoles";
import type { TToken } from "./tokens";

export type TTeamTxnsStatus = "PENDING" | "CONFIRMED" | "FAILED";

export type TTeamFormat = "MINI" | "VOLLEY" | "FULL";

export const teamPickSchema = z.object({
  tokenId: z.string().trim().min(1),
  role: teamRoleSchema,
});

export type TTeamPick = z.infer<typeof teamPickSchema>;

export interface ITeam {
  id: string;
  name: string;
  coinGeckoIds: string[];
  createdAt: Date;
  format: TTeamFormat;
  transaction: {
    status: TTeamTxnsStatus;
  } | null;

  /** Empty for teams created before roles existed. */
  picks: { coinGeckoId: string; role: TTeamRole }[];

  tokens: (TToken | undefined)[];
}
