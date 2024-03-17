import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function createAdmin() {
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 10);

  return await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL!,
      username: process.env.ADMIN_USERNAME!,
      password: hashedPassword,
      role: "ADMIN",
    },
  });
}

async function main() {
  await createAdmin();
}

main()
  .catch((error) => console.error(error))
  .finally(async () => await prisma.$disconnect());
