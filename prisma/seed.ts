import { PrismaClient } from "@prisma/client";
import seedData from "./seed.json";

const prisma = new PrismaClient();

async function createUserRoles() {
  await prisma.userRole.deleteMany();
  return Promise.all(
    seedData.roles.map(async (role) => {
      return prisma.userRole.create({
        data: {
          name: role,
        },
      });
    })
  );
}

async function main() {
  await createUserRoles();
}

main()
  .catch((error) => console.error(error))
  .finally(async () => await prisma.$disconnect());
