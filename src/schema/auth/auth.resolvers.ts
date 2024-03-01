import { Args, Authorized, Ctx, Mutation, Query, Resolver } from "type-graphql";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ServerContext } from "../../types/types";
import APIError from "../../errors/APIError";
import { AuthPayload, AuthResponse } from "./auth.types";
import { User as DBUser } from "@prisma/client";
import { User } from "../user/user.types";

// TODO: fix type
function createToken(user: DBUser) {
  return jwt.sign(
    { userId: user.id, role: (user as any).role.name as string },
    process.env.JWT_SECRET!,
    {
      expiresIn: "1h",
    }
  );
}

@Resolver()
export class AuthResolver {
  @Mutation(() => AuthResponse)
  async signup(@Args() args: AuthPayload, @Ctx() context: ServerContext) {
    const candidate = await this.findUserByUsername(args.username, context);

    if (candidate !== null) {
      throw APIError.BadRequest("User already exists in database");
    }

    const hashedPassword = await bcrypt.hash(args.password, 10);

    const role = await context.db.userRole.findUnique({
      where: { name: "USER" },
    });

    if (role === null) {
      throw APIError.BadRequest("Cannot create user");
    }

    const user = await context.db.user.create({
      data: {
        username: args.username,
        password: hashedPassword,
        role_id: role.id,
      },
    });

    return {
      token: createToken(user),
      user,
    };
  }

  @Mutation(() => AuthResponse)
  async login(@Args() args: AuthPayload, @Ctx() context: ServerContext) {
    const user = await this.findUserByUsername(args.username, context);

    if (user === null) {
      throw APIError.BadRequest(`User ${args.username} was not found`);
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

  @Query(() => User, { nullable: true })
  async me(@Ctx() context: ServerContext) {
    const userId = context.user?.userId;

    if (!userId) {
      return null;
    }

    return context.db.user.findUnique({
      where: { id: userId },
      include: { role: true },
    });
  }

  private async findUserByUsername(
    username: string,
    @Ctx() context: ServerContext
  ) {
    return await context.db.user.findUnique({
      where: { username },
      include: { role: true },
    });
  }
}
