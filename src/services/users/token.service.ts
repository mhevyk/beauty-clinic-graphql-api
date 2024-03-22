import { Service } from "typedi";
import { User } from "@prisma/client";
import { UserPayload } from "../../types/types";
import jwt from "jsonwebtoken";

@Service()
export class TokenService {
  public createToken(user: User) {
    const payload: UserPayload = {
      userId: user.id,
      role: user.role,
    };

    return jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: "1h",
    });
  }

  public static extractUserData(token: string) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET!) as UserPayload;
    } catch (error) {
      return null;
    }
  }
}
