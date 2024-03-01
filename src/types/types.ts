import { PrismaClient } from "@prisma/client";

export type UserPayload = {
  userId: string;
};

export type ServerContext = {
  db: PrismaClient;
  user: UserPayload;
};
