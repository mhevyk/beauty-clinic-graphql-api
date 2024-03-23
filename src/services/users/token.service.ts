import { Service } from "typedi";
import { User, UserRole } from "@prisma/client";
import { UserPayload } from "../../types/types";
import jwt from "jsonwebtoken";

class JwtPayloadDto {
  public readonly userId: number;
  public readonly role: UserRole;

  constructor(user: User) {
    this.userId = user.id;
    this.role = user.role;
  }
}

@Service()
export class TokenService {
  public createJWTToken(user: User) {
    return jwt.sign(new JwtPayloadDto(user), process.env.JWT_SECRET!, {
      expiresIn: "1h",
    });
  }

  public verifyJWTToken(token: string) {
    return this.verifyToken<UserPayload>(token, process.env.JWT_SECRET!);
  }

  public createResetPasswordToken(user: User) {
    return jwt.sign(
      new JwtPayloadDto(user),
      process.env.FORGOT_PASSWORD_SECRET!,
      { expiresIn: "15m" }
    );
  }

  public verifyResetPasswordToken(token: string) {
    return this.verifyToken<UserPayload>(
      token,
      process.env.FORGOT_PASSWORD_SECRET!
    );
  }

  private verifyToken<TPayload extends Record<string, any>>(
    ...args: Parameters<typeof jwt.verify>
  ) {
    try {
      return jwt.verify(...args) as unknown as TPayload;
    } catch (error) {
      return null;
    }
  }
}
