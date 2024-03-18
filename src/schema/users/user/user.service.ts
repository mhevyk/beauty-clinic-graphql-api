import { ServerContext } from "../../../types/types";

export class UserService {
  public static async findGuestUserOrCreate(
    email: string,
    username: string,
    context: ServerContext
  ) {
    const existingUser = await context.db.user.findFirst({
      where: { AND: [{ email }, { username }] },
    });

    if (existingUser === null) {
      return await context.db.user.create({
        data: {
          username,
          email,
          role: "GUEST",
        },
      });
    }

    return existingUser;
  }
}
