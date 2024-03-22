import { Query, Resolver } from "type-graphql";
import { ROLES } from "../../../constants";
import { Service } from "typedi";

@Service()
@Resolver()
export class UserRoleResolver {
  @Query(() => [String])
  public roles() {
    return Object.keys(ROLES);
  }
}
