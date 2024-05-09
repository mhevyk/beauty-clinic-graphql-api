import {
  Arg,
  Authorized,
  Ctx,
  Int,
  Mutation,
  Query,
  Resolver,
  UnauthorizedError,
} from "type-graphql";
import { ServerContext } from "../../../types/types";
import {
  AuthResponse,
  ChangePasswordInput,
  SignInInput,
  SignUpInput,
} from "./auth.types";
import { Inject, Service } from "typedi";
import { AuthService } from "../../../services/users/auth.service";
import { TokenService } from "../../../services/users/token.service";
import sendRefreshToken from "../../../utils/sendRefreshToken";
import { COOKIE_CONFIG, ROLES } from "../../../constants";
import { UserService } from "../../../services/users/user.service";
import { User } from "../user/user.types";

@Service()
@Resolver()
export class AuthResolver {
  constructor(
    @Inject() private readonly authService: AuthService,
    @Inject() private readonly tokenService: TokenService,
    @Inject() private readonly userService: UserService
  ) {}

  @Mutation(() => AuthResponse, { description: "Register a new user" })
  public async signUp(
    @Arg("input") input: SignUpInput,
    @Ctx() context: ServerContext
  ) {
    const userData = await this.authService.signUp(input);

    sendRefreshToken(
      context.res,
      this.tokenService.createRefreshToken(userData.user)
    );

    return userData;
  }

  @Mutation(() => AuthResponse, {
    description: "Authenticate user (login)",
  })
  public async signIn(
    @Arg("input") input: SignInInput,
    @Ctx() context: ServerContext
  ) {
    const userData = await this.authService.signIn(input);

    sendRefreshToken(
      context.res,
      this.tokenService.createRefreshToken(userData.user)
    );

    return userData;
  }

  @Mutation(() => Boolean)
  public logout(@Ctx() context: ServerContext) {
    context.res.clearCookie(process.env.AUTH_COOKIE_KEY!, COOKIE_CONFIG);
    return true;
  }

  @Authorized()
  @Query(() => User)
  public async getCurrentUserDetails(@Ctx() context: ServerContext) {
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    return await this.userService.getById(userId);
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Boolean)
  public async revokeRefreshTokensForUser(
    @Arg("userId", () => Int) userId: number
  ) {
    return await this.authService.revokeRefreshTokensForUser(userId);
  }

  @Mutation(() => Boolean)
  public async forgotPassword(@Arg("email") email: string) {
    await this.authService.forgotPassword(email);
    return true;
  }

  @Mutation(() => Boolean)
  public async resetPassword(@Arg("input") input: ChangePasswordInput) {
    await this.authService.resetPassword(input);
    return true;
  }
}
