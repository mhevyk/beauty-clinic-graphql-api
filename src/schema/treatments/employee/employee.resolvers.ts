import { Ctx, Query, Resolver } from "type-graphql";
import { Employee } from "./employee.types";
import { ServerContext } from "../../../types/types";

@Resolver(Employee)
export class EmployeeResolver {
  @Query(() => [Employee])
  public async availableEmployees(@Ctx() context: ServerContext) {
    return await context.db.employee.findMany({
      where: {
        available: true,
      },
    });
  }
}
