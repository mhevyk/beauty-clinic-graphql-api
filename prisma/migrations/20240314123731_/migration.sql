/*
  Warnings:

  - You are about to drop the column `session_time` on the `TreatmentSession` table. All the data in the column will be lost.
  - You are about to drop the `_EmployeeToTreatment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_TreatmentToTreatmentSession` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_EmployeeToTreatment" DROP CONSTRAINT "_EmployeeToTreatment_A_fkey";

-- DropForeignKey
ALTER TABLE "_EmployeeToTreatment" DROP CONSTRAINT "_EmployeeToTreatment_B_fkey";

-- DropForeignKey
ALTER TABLE "_TreatmentToTreatmentSession" DROP CONSTRAINT "_TreatmentToTreatmentSession_A_fkey";

-- DropForeignKey
ALTER TABLE "_TreatmentToTreatmentSession" DROP CONSTRAINT "_TreatmentToTreatmentSession_B_fkey";

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "message" TEXT;

-- AlterTable
ALTER TABLE "Treatment" ADD COLUMN     "employee_id" INTEGER;

-- AlterTable
ALTER TABLE "TreatmentSession" DROP COLUMN "session_time",
ADD COLUMN     "booked_session_times" TEXT[];

-- DropTable
DROP TABLE "_EmployeeToTreatment";

-- DropTable
DROP TABLE "_TreatmentToTreatmentSession";

-- AddForeignKey
ALTER TABLE "Treatment" ADD CONSTRAINT "Treatment_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE SET NULL ON UPDATE CASCADE;
