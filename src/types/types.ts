import { Prisma, PrismaClient } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/library";

export type UserPayload = {
  userId: number;
  role: string;
};

export type ServerContext = {
  db: PrismaClient;
  user: UserPayload | null;
};

export type TransactionDB = Omit<
  PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends"
>;
