/*
  Warnings:

  - You are about to drop the column `sessionDate` on the `TreatmentSession` table. All the data in the column will be lost.
  - You are about to drop the column `sessionTime` on the `TreatmentSession` table. All the data in the column will be lost.
  - Added the required column `sessionStartDate` to the `TreatmentSession` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TreatmentSession" DROP COLUMN "sessionDate",
DROP COLUMN "sessionTime",
ADD COLUMN     "sessionStartDate" TIMESTAMP(3) NOT NULL;
