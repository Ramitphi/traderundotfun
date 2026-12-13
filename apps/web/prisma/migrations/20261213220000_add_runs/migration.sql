-- CreateEnum
CREATE TYPE "RunFormat" AS ENUM ('LOBBY', 'DUEL', 'DAILY', 'PRACTICE');

-- CreateEnum
CREATE TYPE "RunPickRole" AS ENUM ('NONE', 'CAPTAIN', 'SHORT');

-- CreateEnum
CREATE TYPE "RunPickEnd" AS ENUM ('TAKE_PROFIT', 'SWAPPED_OUT');

-- CreateEnum
CREATE TYPE "RunTokenSource" AS ENUM ('TRENDING', 'NEW', 'MOVER');

-- CreateTable
CREATE TABLE "Run" (
    "id" TEXT NOT NULL,
    "format" "RunFormat" NOT NULL,
    "name" TEXT NOT NULL,
    "slotKey" TEXT,
    "draftOpensAt" TIMESTAMP(3) NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "tickSeconds" INTEGER NOT NULL DEFAULT 60,
    "maxPlayers" INTEGER NOT NULL,
    "heatBudget" INTEGER NOT NULL DEFAULT 100,
    "dataSource" TEXT NOT NULL DEFAULT 'coingecko',
    "createdById" TEXT,
    "botsFilledAt" TIMESTAMP(3),
    "settledAt" TIMESTAMP(3),
    "finalState" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Run_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RunToken" (
    "id" TEXT NOT NULL,
    "runId" TEXT NOT NULL,
    "tokenAddress" TEXT NOT NULL,
    "poolAddress" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT,
    "coinGeckoId" TEXT,
    "dex" TEXT,
    "source" "RunTokenSource" NOT NULL,
    "heat" INTEGER NOT NULL,
    "priceUsd" DOUBLE PRECISION NOT NULL,
    "liquidityUsd" DOUBLE PRECISION NOT NULL,
    "fdvUsd" DOUBLE PRECISION,
    "volume24hUsd" DOUBLE PRECISION NOT NULL,
    "change1hPct" DOUBLE PRECISION NOT NULL,
    "change24hPct" DOUBLE PRECISION NOT NULL,
    "uniqueTraders1h" INTEGER NOT NULL,
    "poolCreatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RunToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RunEntry" (
    "id" TEXT NOT NULL,
    "runId" TEXT NOT NULL,
    "userId" TEXT,
    "isBot" BOOLEAN NOT NULL DEFAULT false,
    "displayName" TEXT NOT NULL,
    "finalScore" DOUBLE PRECISION,
    "finalRank" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RunEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RunPick" (
    "id" TEXT NOT NULL,
    "entryId" TEXT NOT NULL,
    "runTokenId" TEXT NOT NULL,
    "role" "RunPickRole" NOT NULL DEFAULT 'NONE',
    "slot" INTEGER NOT NULL,
    "fromTick" INTEGER,
    "toTick" INTEGER,
    "endReason" "RunPickEnd",

    CONSTRAINT "RunPick_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Run_slotKey_key" ON "Run"("slotKey");

-- CreateIndex
CREATE INDEX "Run_format_startsAt_idx" ON "Run"("format", "startsAt");

-- CreateIndex
CREATE INDEX "Run_endsAt_idx" ON "Run"("endsAt");

-- CreateIndex
CREATE UNIQUE INDEX "RunToken_runId_tokenAddress_key" ON "RunToken"("runId", "tokenAddress");

-- CreateIndex
CREATE INDEX "RunEntry_runId_idx" ON "RunEntry"("runId");

-- CreateIndex
CREATE UNIQUE INDEX "RunEntry_runId_userId_key" ON "RunEntry"("runId", "userId");

-- CreateIndex
CREATE INDEX "RunPick_entryId_idx" ON "RunPick"("entryId");

-- AddForeignKey
ALTER TABLE "Run" ADD CONSTRAINT "Run_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunToken" ADD CONSTRAINT "RunToken_runId_fkey" FOREIGN KEY ("runId") REFERENCES "Run"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunEntry" ADD CONSTRAINT "RunEntry_runId_fkey" FOREIGN KEY ("runId") REFERENCES "Run"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunEntry" ADD CONSTRAINT "RunEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunPick" ADD CONSTRAINT "RunPick_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "RunEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunPick" ADD CONSTRAINT "RunPick_runTokenId_fkey" FOREIGN KEY ("runTokenId") REFERENCES "RunToken"("id") ON DELETE CASCADE ON UPDATE CASCADE;

