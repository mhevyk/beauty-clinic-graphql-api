/*
  Warnings:

  - You are about to drop the column `quantity` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `treatment_id` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `treatment_session_id` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `employee_id` on the `Treatment` table. All the data in the column will be lost.
  - Added the required column `treatment_id` to the `TreatmentSession` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_treatment_id_fkey";

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_treatment_session_id_fkey";

-- DropForeignKey
ALTER TABLE "Treatment" DROP CONSTRAINT "Treatment_employee_id_fkey";

-- AlterTable
ALTER TABLE "Employee" ADD COLUMN     "available" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "quantity",
DROP COLUMN "treatment_id",
DROP COLUMN "treatment_session_id";

-- AlterTable
ALTER TABLE "Treatment" DROP COLUMN "employee_id";

-- AlterTable
ALTER TABLE "TreatmentSession" ADD COLUMN     "treatment_id" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "OrderItem" (
    "id" SERIAL NOT NULL,
    "treatment_session_id" INTEGER NOT NULL,
    "order_id" INTEGER NOT NULL,
    "price_per_unit" DOUBLE PRECISION NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "OrderItem_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TreatmentSession" ADD CONSTRAINT "TreatmentSession_treatment_id_fkey" FOREIGN KEY ("treatment_id") REFERENCES "Treatment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_treatment_session_id_fkey" FOREIGN KEY ("treatment_session_id") REFERENCES "TreatmentSession"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
