import { PrismaClient } from "@prisma/client";
import { User } from "../schema/user/user.types";

export type UserPayload = {
  userId: string;
};

export type ServerContext = {
  db: PrismaClient;
  user: UserPayload;
};
