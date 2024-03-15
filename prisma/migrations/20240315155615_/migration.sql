/*
  Warnings:

  - You are about to drop the column `price_per_unit` on the `OrderItem` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `Treatment` table. All the data in the column will be lost.
  - You are about to drop the column `employee_id` on the `TreatmentSession` table. All the data in the column will be lost.
  - Added the required column `employee_id` to the `OrderItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price_per_unit` to the `Treatment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "TreatmentSession" DROP CONSTRAINT "TreatmentSession_employee_id_fkey";

-- AlterTable
ALTER TABLE "Order" ALTER COLUMN "created_at" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "OrderItem" DROP COLUMN "price_per_unit",
ADD COLUMN     "employee_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Treatment" DROP COLUMN "price",
ADD COLUMN     "price_per_unit" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "TreatmentSession" DROP COLUMN "employee_id";

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
