import { Args, Ctx, Mutation, Query, Resolver } from "type-graphql";
import bcrypt from "bcryptjs";
import { ServerContext } from "../../../types/types";
import APIError from "../../../errors/APIError";
import { AuthResponse, SignInArgs, SignUpArgs } from "./auth.types";
import { User } from "../user/user.types";
import { createToken } from "../../../utils/createToken";
import { ROLES } from "../../../constants";

@Resolver()
export class AuthResolver {
  @Mutation(() => AuthResponse, { description: "Register a new user" })
  public async signUp(@Args() args: SignUpArgs, @Ctx() context: ServerContext) {
    const candidate = await context.db.user.findFirst({
      where: { OR: [{ username: args.username }, { email: args.email }] },
      include: { role: true },
    });

    if (candidate !== null) {
      throw APIError.BadRequest("User already exists in database");
    }

    const hashedPassword = await bcrypt.hash(args.password, 10);

    const user = await context.db.user.create({
      data: {
        email: args.email,
        username: args.username,
        password: hashedPassword,
        role: { connect: { name: ROLES.USER } },
      },
      include: {
        role: true,
      },
    });

    return {
      token: createToken(user),
      user,
    };
  }

  @Mutation(() => AuthResponse, {
    description: "Authenticate user (login)",
  })
  public async signIn(@Args() args: SignInArgs, @Ctx() context: ServerContext) {
    const user = await this.findUserByUserNameOrEmail(
      args.username_or_email,
      context
    );

    if (user === null) {
      throw APIError.BadRequest(`User was not found`);
    }

    const arePasswordEqual = await bcrypt.compare(args.password, user.password);

    if (!arePasswordEqual) {
      throw APIError.BadRequest("Invalid password");
    }

    return {
      token: createToken(user),
      user,
    };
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

    return context.db.user.findUnique({
      where: { id: userId },
      include: { role: true },
    });
  }

  private async findUserByUserNameOrEmail(
    usernameOrEmail: string,
    @Ctx() context: ServerContext
  ) {
    const emailRegex = /^\S+@\S+\.\S+$/;
    const searchCondition = emailRegex.test(usernameOrEmail)
      ? "email"
      : "username";

    return await context.db.user.findFirst({
      where: { [searchCondition]: usernameOrEmail },
      include: { role: true },
    });
  }
}
