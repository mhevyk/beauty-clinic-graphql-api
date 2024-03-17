/*
  Warnings:

  - You are about to drop the column `email` on the `ContactFormEntry` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `ContactFormEntry` table. All the data in the column will be lost.
  - Added the required column `userId` to the `ContactFormEntry` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ContactFormEntry" DROP COLUMN "email",
DROP COLUMN "username",
ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "TreatmentSession" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AddForeignKey
ALTER TABLE "ContactFormEntry" ADD CONSTRAINT "ContactFormEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
