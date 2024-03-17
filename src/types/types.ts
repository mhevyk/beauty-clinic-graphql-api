import { PrismaClient } from "@prisma/client";

export type UserPayload = {
  userId: number;
  role: string;
};

export type ServerContext = {
  db: PrismaClient;
  user: UserPayload | null;
};
