import { Ctx, Query, Resolver } from "type-graphql";
import { UserRole } from "./role.types";
import { ServerContext } from "../../types/types";

@Resolver(UserRole)
export class UserRoleResolver {
  @Query(() => [UserRole])
  async roles(@Ctx() context: ServerContext) {
    return context.db.userRole.findMany();
  }
}
