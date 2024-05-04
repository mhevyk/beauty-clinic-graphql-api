import { Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";
import { CreateEmployeeInput } from "../../schema/treatments/employee/employee.types";

const employeeBaseInclude = {
  treatments: true,
  treatmentSessions: true, // TODO: exclude treatment and employee from return
};

@Service()
export class EmployeeService extends DBService {
  public async getAll() {
    return this.db.employee.findMany({
      include: employeeBaseInclude,
    });
  }

  public async getQualifiedEmployees(treatmentId: number) {
    return this.db.employee.findMany({
      where: {
        treatments: {
          some: {
            id: treatmentId,
          },
        },
      },
      include: employeeBaseInclude,
    });
  }

  public async getById(id: number) {
    const employee = await this.db.employee.findUnique({
      where: { id },
      include: employeeBaseInclude,
    });

    if (employee === null) {
      throw APIError.NotFound(`Employee with id ${id} was not found`);
    }

    return employee;
  }

  public async create(args: CreateEmployeeInput) {
    const treatmentIds = args.treatmentIds;

    for (const treatmentId of treatmentIds) {
      const existingTreatment = await this.db.treatment.findUnique({
        where: { id: treatmentId },
      });

      if (existingTreatment === null) {
        throw APIError.BadRequest(
          `Treatment with id ${treatmentId} does not exist`
        );
      }
    }

    return await this.db.employee.create({
      data: {
        name: args.name,
        treatments: {
          connect: treatmentIds.map((treatmentId) => ({ id: treatmentId })),
        },
      },
      include: employeeBaseInclude,
    });
  }
}
