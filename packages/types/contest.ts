import type { TTeamFormat } from "./teams";

export type TContestStatus = "UPCOMING" | "ACTIVE" | "COMPLETED" | "CANCELLED";

export interface IContest {
  id: string;
  name: string;
  onChainAddress: string;
  format: TTeamFormat;
  size: number;
  entryFee: bigint;
  prizePool: bigint;
  startTime: Date;
  endTime: Date;
  _count: {
    contestEntries: number;
  };
  status: TContestStatus;
  createdAt: Date;
  updatedAt: Date;
}
