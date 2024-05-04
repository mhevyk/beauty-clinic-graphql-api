/*
  Warnings:

  - You are about to drop the column `createdAt` on the `TreatmentSession` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[treatmentId]` on the table `TreatmentSession` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "TreatmentSession" DROP COLUMN "createdAt";

-- CreateIndex
CREATE UNIQUE INDEX "TreatmentSession_treatmentId_key" ON "TreatmentSession"("treatmentId");
