import { User, UserRole } from "@prisma/client";
import { UserPayload } from "../types/types";
import jwt from "jsonwebtoken";

type UserWithRole = User & { role: UserRole };

export function createToken(user: UserWithRole) {
  const payload: UserPayload = {
    userId: user.id,
    role: user.role.name,
  };

  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });
}
