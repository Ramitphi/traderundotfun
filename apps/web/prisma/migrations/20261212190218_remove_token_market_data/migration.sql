/*
  Warnings:

  - You are about to drop the `TokenMarketData` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "TokenMarketData" DROP CONSTRAINT "TokenMarketData_tokenId_fkey";

-- DropTable
DROP TABLE "TokenMarketData";
