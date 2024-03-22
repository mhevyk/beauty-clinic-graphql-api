import { Inject, Service } from "typedi";
import { DBService } from "../db.service";
import { UserService } from "./user.service";
import APIError from "../../errors/APIError";
import bcrypt from "bcryptjs";
import { User } from ".prisma/client";
import { TokenService } from "./token.service";

type SignUpArgs = {
  email: string;
  username: string;
  password: string;
};

type SignInArgs = {
  usernameOrEmail: string;
} & Pick<SignUpArgs, "password">;

@Service()
export class AuthService extends DBService {
  constructor(
    @Inject() private readonly userService: UserService,
    @Inject() private readonly tokenService: TokenService
  ) {
    super();
  }

  public async signUp(args: SignUpArgs) {
    const candidate = await this.userService.getByUsernameAndEmail({
      username: args.username,
      email: args.email,
    });

    const isGuest = candidate && candidate.role === "GUEST";

    if (candidate !== null && !isGuest) {
      throw APIError.BadRequest("User already exists in database");
    }

    const hashedPassword = await bcrypt.hash(args.password, 10);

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
        ...sharedData,
      });
    }

    return {
      token: this.tokenService.createToken(user),
      user,
    };
  }

  public async signIn(args: SignInArgs) {
    const user = await this.userService.getByUsernameOrEmail(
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
      token: this.tokenService.createToken(user),
      user,
    };
  }

  public async getMe(userId: number) {
    return await this.userService.getById(userId);
  }
}
