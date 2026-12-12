/*
  Warnings:

  - You are about to drop the column `createdAt` on the `ContestEntry` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `ContestEntry` table. All the data in the column will be lost.
  - You are about to drop the column `tokenId` on the `ContestToken` table. All the data in the column will be lost.
  - You are about to drop the column `teamSize` on the `Team` table. All the data in the column will be lost.
  - You are about to drop the `TeamToken` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Token` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TokenScore` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[contestId,coinGeckoId]` on the table `ContestToken` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `coinGeckoId` to the `ContestToken` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ContestEntry" DROP CONSTRAINT "ContestEntry_userId_fkey";

-- DropForeignKey
ALTER TABLE "ContestToken" DROP CONSTRAINT "ContestToken_tokenId_fkey";

-- DropForeignKey
ALTER TABLE "TeamToken" DROP CONSTRAINT "TeamToken_teamId_fkey";

-- DropForeignKey
ALTER TABLE "TeamToken" DROP CONSTRAINT "TeamToken_tokenId_fkey";

-- DropForeignKey
ALTER TABLE "TokenScore" DROP CONSTRAINT "TokenScore_contestId_fkey";

-- DropForeignKey
ALTER TABLE "TokenScore" DROP CONSTRAINT "TokenScore_tokenId_fkey";

-- DropIndex
DROP INDEX "ContestEntry_userId_idx";

-- DropIndex
DROP INDEX "ContestToken_contestId_tokenId_key";

-- DropIndex
DROP INDEX "ContestToken_tokenId_idx";

-- AlterTable
ALTER TABLE "ContestEntry" DROP COLUMN "createdAt",
DROP COLUMN "userId";

-- AlterTable
ALTER TABLE "ContestToken" DROP COLUMN "tokenId",
ADD COLUMN     "coinGeckoId" TEXT NOT NULL,
ADD COLUMN     "endPrice" DECIMAL(65,30),
ADD COLUMN     "endPriceCapturedAt" TIMESTAMP(3),
ADD COLUMN     "points" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "startPrice" DECIMAL(65,30),
ADD COLUMN     "startPriceCapturedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Team" DROP COLUMN "teamSize",
ADD COLUMN     "coinGeckoIds" TEXT[];

-- DropTable
DROP TABLE "TeamToken";

-- DropTable
DROP TABLE "Token";

-- DropTable
DROP TABLE "TokenScore";

-- CreateIndex
CREATE INDEX "ContestToken_coinGeckoId_idx" ON "ContestToken"("coinGeckoId");

-- CreateIndex
CREATE UNIQUE INDEX "ContestToken_contestId_coinGeckoId_key" ON "ContestToken"("contestId", "coinGeckoId");
