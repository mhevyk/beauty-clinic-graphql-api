import { Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";
import { CreateEmployeeInput } from "../../schema/treatments/employee/employee.types";

@Service()
export class EmployeeService extends DBService {
  public async getAll() {
    return this.db.employee.findMany();
  }

  public async getById(id: number) {
    const employee = await this.db.employee.findUnique({ where: { id } });

    if (employee === null) {
      throw APIError.NotFound(`Employee with id ${id} was not found`);
    }

    return employee;
  }

  public async create(args: CreateEmployeeInput) {
    return await this.db.employee.create({ data: { name: args.name } });
  }

  public async updateAvailabilityById(id: number, available: boolean) {
    await this.db.employee.update({
      where: { id },
      data: { available },
    });
  }
}
