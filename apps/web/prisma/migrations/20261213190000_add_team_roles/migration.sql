-- CreateEnum
CREATE TYPE "TeamRole" AS ENUM ('ALPHA', 'MOONSHOT', 'ANCHOR', 'HEDGE', 'VOLUME_HUNTER', 'SNIPER', 'NARRATIVE');

-- CreateTable
CREATE TABLE "TeamPick" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "coinGeckoId" TEXT NOT NULL,
    "role" "TeamRole" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeamPick_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TeamPick_coinGeckoId_idx" ON "TeamPick"("coinGeckoId");

-- CreateIndex
CREATE UNIQUE INDEX "TeamPick_teamId_role_key" ON "TeamPick"("teamId", "role");

-- CreateIndex
CREATE UNIQUE INDEX "TeamPick_teamId_coinGeckoId_key" ON "TeamPick"("teamId", "coinGeckoId");

-- AddForeignKey
ALTER TABLE "TeamPick" ADD CONSTRAINT "TeamPick_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

