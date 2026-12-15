-- On-chain Runs: entry fees, board and result hashes, sealed squads.
ALTER TABLE "Run" ADD COLUMN "entryFeeLamports" BIGINT NOT NULL DEFAULT 0,
ADD COLUMN "onchainAddress" TEXT,
ADD COLUMN "onchainStatus" TEXT,
ADD COLUMN "boardHash" TEXT,
ADD COLUMN "onchainCreateSig" TEXT,
ADD COLUMN "resultHash" TEXT,
ADD COLUMN "onchainSettleSig" TEXT,
ADD COLUMN "onchainSyncAt" TIMESTAMP(3);

ALTER TABLE "RunEntry" ADD COLUMN "commitment" TEXT,
ADD COLUMN "salt" TEXT,
ADD COLUMN "sealSig" TEXT,
ADD COLUMN "onchainEntry" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "prizeLamports" BIGINT,
ADD COLUMN "payoutSig" TEXT;
