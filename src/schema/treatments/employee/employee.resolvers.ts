import { Arg, Authorized, Ctx, Mutation, Query, Resolver } from "type-graphql";
import { CreateEmployeeInput, Employee } from "./employee.types";
import { ServerContext } from "../../../types/types";
import { ROLES } from "../../../constants";

@Resolver(Employee)
export class EmployeeResolver {
  @Authorized([ROLES.ADMIN])
  @Query(() => [Employee])
  public async employees(@Ctx() context: ServerContext) {
    return context.db.employee.findMany();
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Employee)
  public async createEmployee(
    @Arg("input") input: CreateEmployeeInput,
    @Ctx() context: ServerContext
  ) {
    return await context.db.employee.create({ data: { name: input.name } });
  }
}
