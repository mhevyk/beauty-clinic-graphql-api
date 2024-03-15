import { Ctx, Query, Resolver } from "type-graphql";
import { User } from "./user.types";
import { ServerContext } from "../../../types/types";

@Resolver(User)
export class UserResolver {
  @Query(() => [User])
  public async users(@Ctx() context: ServerContext) {
    return await context.db.user.findMany({ include: { role: true } });
  }
}
