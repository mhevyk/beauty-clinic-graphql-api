import { Ctx, Query, Resolver } from "type-graphql";
import { ServerContext } from "../../../types/types";
import { ROLES } from "../../../constants";

@Resolver()
export class UserRoleResolver {
  @Query(() => [String])
  public roles(@Ctx() context: ServerContext) {
    return Object.keys(ROLES);
  }
}
