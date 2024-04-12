import { Inject, Service } from "typedi";
import { DBService } from "../db.service";
import { UserService } from "./user.service";
import APIError from "../../errors/APIError";
import { User } from ".prisma/client";
import { TokenService } from "./token.service";
import { MailService } from "./mail.service";
import { ChangePasswordInput } from "../../schema/users/auth/auth.types";
import bcrypt from "bcryptjs";

type SignUpArgs = {
  email: string;
  username: string;
  password: string;
  phoneNumber?: string;
};

type SignInArgs = {
  usernameOrEmail: string;
} & Pick<SignUpArgs, "password">;

@Service()
export class AuthService {
  constructor(
    @Inject() private readonly userService: UserService,
    @Inject() private readonly tokenService: TokenService,
    @Inject() private readonly mailService: MailService
  ) {}

  public async signUp(args: SignUpArgs) {
    const candidate = await this.userService.getByUsernameOrEmailSeparateFields(
      {
        username: args.username,
        email: args.email,
      }
    );

    const isGuest = candidate && candidate.role === "GUEST";

    if (candidate !== null && !isGuest) {
      throw APIError.BadRequest("User already exists in database");
    }

    const hashedPassword = await this.hashPassword(args.password);

    const sharedData = {
      password: hashedPassword,
      role: "USER",
    } as const;

    let user: User;

    if (isGuest) {
      user = await this.userService.updateById(candidate.id, sharedData);
    } else {
      user = await this.userService.create({
        email: args.email,
        username: args.username,
        phoneNumber: args.phoneNumber,
        ...sharedData,
      });
    }

    return {
      token: this.tokenService.createAccessToken(user),
      user,
    };
  }

  public async signIn(args: SignInArgs) {
    const user = await this.userService.getByUsernameOrEmailSingleField(
      args.usernameOrEmail
    );

    if (user === null) {
      throw APIError.BadRequest(`User was not found`);
    }

    if (user.role === "GUEST" || user.password === null) {
      throw APIError.BadRequest("User is guest! Please, signup first!");
    }

    const arePasswordEqual = await bcrypt.compare(args.password, user.password);

    if (!arePasswordEqual) {
      throw APIError.BadRequest("Invalid password");
    }

    return {
      token: this.tokenService.createAccessToken(user),
      user,
    };
  }

  public async revokeRefreshTokensForUser(userId: number) {
    return this.userService.revokeRefreshTokensForUserById(userId);
  }

  public async getMe(userId: number) {
    return await this.userService.getById(userId);
  }

  public async forgotPassword(usernameOrEmail: string) {
    const user = await this.userService.getByUsernameOrEmailSingleField(
      usernameOrEmail
    );

    if (user === null) {
      throw APIError.NotFound("User was not found");
    }

    const token = this.tokenService.createResetPasswordToken(user);
    const resetPasswordLink = new URL(
      `/reset-password/?token=${token}`,
      process.env.CLIENT_URL
    ).href;

    await this.mailService.sendResetPasswordMail(user.email, resetPasswordLink);
  }

  public async resetPassword(input: ChangePasswordInput) {
    const userPayload = this.tokenService.verifyResetPasswordToken(input.token);

    if (userPayload === null) {
      throw APIError.BadRequest("Reset password token is not valid");
    }

    const user = await this.userService.getById(userPayload.userId);

    if (user === null) {
      throw APIError.BadRequest("User was not found");
    }

    const hashedPassword = await this.hashPassword(input.password);

    await this.userService.updatePassword(user.id, hashedPassword);
  }

  private async hashPassword(password: string) {
    return await bcrypt.hash(password, 10);
  }
}
