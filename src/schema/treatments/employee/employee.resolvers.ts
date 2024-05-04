import { Arg, Authorized, Int, Mutation, Query, Resolver } from "type-graphql";
import { CreateEmployeeInput, Employee } from "./employee.types";
import { ROLES } from "../../../constants";
import { Inject, Service } from "typedi";
import { EmployeeService } from "../../../services/treatments/employee.service";

@Service()
@Resolver(Employee)
export class EmployeeResolver {
  constructor(@Inject() private readonly employeeService: EmployeeService) {}

  @Authorized([ROLES.ADMIN])
  @Query(() => [Employee])
  public async employees() {
    return await this.employeeService.getAll();
  }

  @Query(() => [Employee])
  public async qualifiedEmployees(
    @Arg("treatmentId", () => Int) treatmentId: number
  ) {
    return this.employeeService.getQualifiedEmployees(treatmentId);
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Employee)
  public async createEmployee(@Arg("input") input: CreateEmployeeInput) {
    return await this.employeeService.create(input);
  }
}
