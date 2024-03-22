import { Query, Resolver } from "type-graphql";
import { User } from "./user.types";
import { Inject, Service } from "typedi";
import { UserService } from "../../../services/users/user.service";

@Service()
@Resolver(User)
export class UserResolver {
  constructor(@Inject() private readonly userService: UserService) {}

  @Query(() => [User])
  public async users() {
    return await this.userService.getAll();
  }
}
