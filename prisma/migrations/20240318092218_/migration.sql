/*
  Warnings:

  - You are about to drop the column `treatmentId` on the `OrderItem` table. All the data in the column will be lost.
  - Added the required column `treatmentId` to the `TreatmentSession` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_treatmentId_fkey";

-- AlterTable
ALTER TABLE "OrderItem" DROP COLUMN "treatmentId";

-- AlterTable
ALTER TABLE "TreatmentSession" ADD COLUMN     "treatmentId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "TreatmentSession" ADD CONSTRAINT "TreatmentSession_treatmentId_fkey" FOREIGN KEY ("treatmentId") REFERENCES "Treatment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
