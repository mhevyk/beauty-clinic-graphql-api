import { PrismaClient, UserRole } from "@prisma/client";
import seedData from "./seed.json";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function createUserRoles() {
  await prisma.userRole.deleteMany();
  return Promise.all(
    seedData.roles.map((role) => {
      return prisma.userRole.create({
        data: {
          name: role,
        },
      });
    })
  );
}

async function createAdmin(roles: UserRole[]) {
  await prisma.user.deleteMany();

  const adminRole = roles.find((role) => role.name === "ADMIN");

  if (!adminRole) {
    throw new Error("Cannot create admin");
  }

  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 10);

  return await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL!,
      username: process.env.ADMIN_USERNAME!,
      password: hashedPassword,
      role: { connect: { id: adminRole.id } },
    },
  });
}

async function main() {
  const roles = await createUserRoles();
  await createAdmin(roles);
}

main()
  .catch((error) => console.error(error))
  .finally(async () => await prisma.$disconnect());
