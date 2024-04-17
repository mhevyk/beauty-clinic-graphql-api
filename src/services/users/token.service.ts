import { Service } from "typedi";
import { User } from "@prisma/client";
import { UserPayload, UserPayloadWithTokenVersion } from "../../types/types";
import jwt from "jsonwebtoken";

function createUserPayload(user: User) {
  return {
    userId: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
  };
}

@Service()
export class TokenService {
  public createAccessToken(user: User) {
    return jwt.sign(createUserPayload(user), process.env.JWT_ACCESS_SECRET!, {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN!,
    });
  }

  public verifyAccessToken(token: string) {
    return this.verifyToken<UserPayload>(token, process.env.JWT_ACCESS_SECRET!);
  }

  public createRefreshToken(user: User) {
    return jwt.sign(
      { ...createUserPayload(user), tokenVersion: user.tokenVersion },
      process.env.JWT_REFRESH_SECRET!,
      {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN!,
      }
    );
  }

  public verifyRefreshToken(token: string) {
    return this.verifyToken<UserPayloadWithTokenVersion>(
      token,
      process.env.JWT_REFRESH_SECRET!
    );
  }

  public createResetPasswordToken(user: User) {
    return jwt.sign(
      createUserPayload(user),
      process.env.FORGOT_PASSWORD_SECRET!,
      { expiresIn: process.env.FORGOT_PASSWORD_EXPIRES_IN! }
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
