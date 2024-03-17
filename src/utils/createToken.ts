import { User } from "@prisma/client";
import { UserPayload } from "../types/types";
import jwt from "jsonwebtoken";

export function createToken(user: User) {
  const payload: UserPayload = {
    userId: user.id,
    role: user.role,
  };

  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });
}
