import { Args, Ctx, Mutation, Resolver } from "type-graphql";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ServerContext } from "../../types/types";
import APIError from "../../errors/APIError";
import { AuthPayload, AuthResponse } from "./auth.types";

@Resolver()
export class AuthResolver {
  @Mutation(() => AuthResponse)
  async signup(@Args() args: AuthPayload, @Ctx() context: ServerContext) {
    const candidate = await context.db.user.findUnique({
      where: { username: args.username },
    });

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

    // TODO: replace with env secret
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!);

    return {
      token,
      user: {
        id: user.id,
        name: user.username,
        role: role,
        posts: [],
      },
    };
  }

  @Mutation(() => AuthResponse)
  async login(@Args() args: AuthPayload, @Ctx() context: ServerContext) {
    const user = await context.db.user.findUnique({
      where: { username: args.username },
    });

    if (user === null) {
      throw APIError.BadRequest(
        `Користувач з ім'ям ${args.username} не знайдений`
      );
    }

    const arePasswordEqual = await bcrypt.compare(args.password, user.password);

    if (!arePasswordEqual) {
      throw APIError.BadRequest("Неправильний пароль");
    }

    // TODO: replace with env secret
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!);

    return {
      token,
      secret: process.env.JWT_SECRET,
      user,
    };
  }
}
