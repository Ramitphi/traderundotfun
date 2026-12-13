import type { TToken } from "./tokens";

export type TTeamTxnsStatus = "PENDING" | "CONFIRMED" | "FAILED";

export interface ITeam {
  id: string;
  name: string;
  coinGeckoIds: string[];
  createdAt: Date;
  transaction: {
    status: TTeamTxnsStatus;
  } | null;

  tokens: (TToken | undefined)[];
}
