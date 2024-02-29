import { PrismaClient } from "@prisma/client";

export type ServerContext = {
  db: PrismaClient;
  userId: string;
};
