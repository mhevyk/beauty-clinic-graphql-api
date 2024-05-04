/*
  Warnings:

  - You are about to drop the column `available` on the `Employee` table. All the data in the column will be lost.
  - Made the column `sessionStartDatetime` on table `TreatmentSession` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sessionEndDatetime` on table `TreatmentSession` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "available";

-- AlterTable
ALTER TABLE "TreatmentSession" ALTER COLUMN "sessionStartDatetime" SET NOT NULL,
ALTER COLUMN "sessionEndDatetime" SET NOT NULL;

-- CreateTable
CREATE TABLE "_EmployeeToTreatment" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_EmployeeToTreatment_AB_unique" ON "_EmployeeToTreatment"("A", "B");

-- CreateIndex
CREATE INDEX "_EmployeeToTreatment_B_index" ON "_EmployeeToTreatment"("B");

-- AddForeignKey
ALTER TABLE "_EmployeeToTreatment" ADD CONSTRAINT "_EmployeeToTreatment_A_fkey" FOREIGN KEY ("A") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToTreatment" ADD CONSTRAINT "_EmployeeToTreatment_B_fkey" FOREIGN KEY ("B") REFERENCES "Treatment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
