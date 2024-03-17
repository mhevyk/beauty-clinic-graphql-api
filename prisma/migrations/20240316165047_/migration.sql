/*
  Warnings:

  - You are about to drop the column `treatment_id` on the `TreatmentSession` table. All the data in the column will be lost.
  - Added the required column `employee_id` to the `TreatmentSession` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_employee_id_fkey";

-- DropForeignKey
ALTER TABLE "TreatmentSession" DROP CONSTRAINT "TreatmentSession_treatment_id_fkey";

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "treatment_id" INTEGER,
ALTER COLUMN "employee_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "TreatmentSession" DROP COLUMN "treatment_id",
ADD COLUMN     "employee_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "TreatmentSession" ADD CONSTRAINT "TreatmentSession_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_treatment_id_fkey" FOREIGN KEY ("treatment_id") REFERENCES "Treatment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
