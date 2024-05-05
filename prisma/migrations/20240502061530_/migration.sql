/*
  Warnings:

  - A unique constraint covering the columns `[orderId]` on the table `TreatmentSession` will be added. If there are existing duplicate values, this will fail.
  - Made the column `orderId` on table `TreatmentSession` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "TreatmentSession" DROP CONSTRAINT "TreatmentSession_orderId_fkey";

-- AlterTable
ALTER TABLE "TreatmentSession" ALTER COLUMN "orderId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "TreatmentSession_orderId_key" ON "TreatmentSession"("orderId");

-- AddForeignKey
ALTER TABLE "TreatmentSession" ADD CONSTRAINT "TreatmentSession_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
