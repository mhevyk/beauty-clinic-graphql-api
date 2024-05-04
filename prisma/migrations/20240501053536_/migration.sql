/*
  Warnings:

  - You are about to drop the column `sessionEndDatetime` on the `TreatmentSession` table. All the data in the column will be lost.
  - You are about to drop the column `sessionStartDatetime` on the `TreatmentSession` table. All the data in the column will be lost.
  - You are about to drop the `OrderItem` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `endsAt` to the `TreatmentSession` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startsAt` to the `TreatmentSession` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_orderId_fkey";

-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_treatmentSessionId_fkey";

-- AlterTable
ALTER TABLE "TreatmentSession" DROP COLUMN "sessionEndDatetime",
DROP COLUMN "sessionStartDatetime",
ADD COLUMN     "endsAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "orderId" INTEGER,
ADD COLUMN     "startsAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "OrderItem";

-- AddForeignKey
ALTER TABLE "TreatmentSession" ADD CONSTRAINT "TreatmentSession_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;
