-- AlterTable
ALTER TABLE "User" ADD COLUMN     "phone_number" TEXT;

-- CreateTable
CREATE TABLE "Employee" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Treatment" (
    "id" SERIAL NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "duration" INTEGER NOT NULL,
    "image_url" TEXT NOT NULL,

    CONSTRAINT "Treatment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TreatmentSession" (
    "id" SERIAL NOT NULL,
    "session_date" TIMESTAMP(3) NOT NULL,
    "session_time" TEXT NOT NULL,
    "employee_id" INTEGER NOT NULL,

    CONSTRAINT "TreatmentSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" SERIAL NOT NULL,
    "treatment_id" INTEGER NOT NULL,
    "treatment_session_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_EmployeeToTreatment" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_TreatmentToTreatmentSession" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_EmployeeToTreatment_AB_unique" ON "_EmployeeToTreatment"("A", "B");

-- CreateIndex
CREATE INDEX "_EmployeeToTreatment_B_index" ON "_EmployeeToTreatment"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_TreatmentToTreatmentSession_AB_unique" ON "_TreatmentToTreatmentSession"("A", "B");

-- CreateIndex
CREATE INDEX "_TreatmentToTreatmentSession_B_index" ON "_TreatmentToTreatmentSession"("B");

-- AddForeignKey
ALTER TABLE "TreatmentSession" ADD CONSTRAINT "TreatmentSession_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_treatment_id_fkey" FOREIGN KEY ("treatment_id") REFERENCES "Treatment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_treatment_session_id_fkey" FOREIGN KEY ("treatment_session_id") REFERENCES "TreatmentSession"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToTreatment" ADD CONSTRAINT "_EmployeeToTreatment_A_fkey" FOREIGN KEY ("A") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToTreatment" ADD CONSTRAINT "_EmployeeToTreatment_B_fkey" FOREIGN KEY ("B") REFERENCES "Treatment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TreatmentToTreatmentSession" ADD CONSTRAINT "_TreatmentToTreatmentSession_A_fkey" FOREIGN KEY ("A") REFERENCES "Treatment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TreatmentToTreatmentSession" ADD CONSTRAINT "_TreatmentToTreatmentSession_B_fkey" FOREIGN KEY ("B") REFERENCES "TreatmentSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
