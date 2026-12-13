import type { TToken } from "./tokens";

export type TTeamTxnsStatus = "PENDING" | "CONFIRMED" | "FAILED";

export type TTeamFormat = "MINI" | "VOLLEY" | "FULL";

export interface ITeam {
  id: string;
  name: string;
  coinGeckoIds: string[];
  createdAt: Date;
  format: TTeamFormat;
  transaction: {
    status: TTeamTxnsStatus;
  } | null;

  tokens: (TToken | undefined)[];
}
