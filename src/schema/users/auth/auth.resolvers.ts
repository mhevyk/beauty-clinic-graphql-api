import { Arg, Authorized, Ctx, Int, Mutation, Query, Resolver } from "type-graphql";
import { ServerContext } from "../../../types/types";
import {
  AuthResponse,
  ChangePasswordInput,
  SignInInput,
  SignUpInput,
} from "./auth.types";
import { User } from "../user/user.types";
import { Inject, Service } from "typedi";
import { AuthService } from "../../../services/users/auth.service";
import { TokenService } from "../../../services/users/token.service";
import sendRefreshToken from "../../../utils/sendRefreshToken";
import { ROLES } from "../../../constants";

@Service()
@Resolver()
export class AuthResolver {
  constructor(
    @Inject() private readonly authService: AuthService,
    @Inject() private readonly tokenService: TokenService
  ) {}

  @Mutation(() => AuthResponse, { description: "Register a new user" })
  public async signUp(@Arg("input") input: SignUpInput) {
    return await this.authService.signUp(input);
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

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Boolean)
  public async revokeRefreshTokensForUser(
    @Arg("userId", () => Int) userId: number
  ) {
    return await this.authService.revokeRefreshTokensForUser(userId);
  }

  @Query(() => User, {
    nullable: true,
    description: "Return user if user is authenticated and null otherwise",
  })
  public async me(@Ctx() context: ServerContext) {
    const userId = context.user?.userId;

    if (!userId) {
      return null;
    }

    return this.authService.getMe(userId);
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
