-- AlterTable
ALTER TABLE "Run" ADD COLUMN     "entryFeeUsd" DECIMAL(65,30) NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "RunPayment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "runId" TEXT NOT NULL,
    "runEntryId" TEXT,
    "amountUsd" DECIMAL(65,30) NOT NULL,
    "lamports" BIGINT NOT NULL,
    "signature" TEXT NOT NULL,
    "status" "TransactionStatus" NOT NULL DEFAULT 'PENDING',
    "confirmationTimeStamp" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RunPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "RunPayment_runEntryId_key" ON "RunPayment"("runEntryId");

-- CreateIndex
CREATE UNIQUE INDEX "RunPayment_signature_key" ON "RunPayment"("signature");

-- CreateIndex
CREATE INDEX "RunPayment_userId_idx" ON "RunPayment"("userId");

-- CreateIndex
CREATE INDEX "RunPayment_runId_status_idx" ON "RunPayment"("runId", "status");

-- AddForeignKey
ALTER TABLE "RunPayment" ADD CONSTRAINT "RunPayment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunPayment" ADD CONSTRAINT "RunPayment_runId_fkey" FOREIGN KEY ("runId") REFERENCES "Run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RunPayment" ADD CONSTRAINT "RunPayment_runEntryId_fkey" FOREIGN KEY ("runEntryId") REFERENCES "RunEntry"("id") ON DELETE SET NULL ON UPDATE CASCADE;
