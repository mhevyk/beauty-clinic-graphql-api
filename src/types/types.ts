import { Prisma, PrismaClient } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/library";
import { Response } from "express";

export type UserPayload = {
  userId: number;
  role: string;
};

export type UserPayloadWithTokenVersion = UserPayload & {
  tokenVersion: number;
}

export type ServerContext = {
  user: UserPayload | null;
  res: Response;
};

export type TransactionDB = Omit<
  PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends"
>;
