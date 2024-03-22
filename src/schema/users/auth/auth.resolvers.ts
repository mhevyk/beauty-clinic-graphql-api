import { Args, Ctx, Mutation, Query, Resolver } from "type-graphql";
import { ServerContext } from "../../../types/types";
import { AuthResponse, SignInArgs, SignUpArgs } from "./auth.types";
import { User } from "../user/user.types";
import { Inject, Service } from "typedi";
import { AuthService } from "../../../services/users/auth.service";

@Service()
@Resolver()
export class AuthResolver {
  constructor(@Inject() private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse, { description: "Register a new user" })
  public async signUp(@Args() args: SignUpArgs) {
    return await this.authService.signUp(args);
  }

  @Mutation(() => AuthResponse, {
    description: "Authenticate user (login)",
  })
  public async signIn(@Args() args: SignInArgs) {
    return this.authService.signIn(args);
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
}
