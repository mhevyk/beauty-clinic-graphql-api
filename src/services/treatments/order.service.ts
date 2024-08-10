import { Inject, Service } from "typedi";
import { DBService } from "../db.service";
import {
  CreateOrderByAuthorizedUserInput,
  Order,
} from "../../schema/treatments/order/order.types";
import { TreatmentService } from "./treatment.service";
import { addMinutes } from "date-fns";
import { EmployeeService } from "./employee.service";
import APIError from "../../errors/APIError";

type CreateOrderArgs = CreateOrderByAuthorizedUserInput & {
  userId: number;
};

@Service()
export class OrderService extends DBService {
  constructor(
    @Inject() private readonly treatmentService: TreatmentService,
    @Inject() private readonly employeeService: EmployeeService
  ) {
    super();
  }

  public async getAll() {
    return this.db.order.findMany({
      include: {
        user: true,
        orderedSessions: {
          include: {
            treatment: true,
            employee: true,
          },
        },
      },
    });
  }

  public async getById(id: number) {
    return await this.db.order.findUnique({
      where: { id },
      include: {
        user: true,
        orderedSessions: {
          include: {
            treatment: true,
            employee: true,
          },
        },
      },
    });
  }

  public async create(args: CreateOrderArgs) {
    return await this.db.$transaction(async (tx) => {
      const getEmployeeByIdInTransaction = this.employeeService.getById.bind({
        db: tx,
      });

      const getTreatmentByIdInTransaction = this.treatmentService.getById.bind({
        db: tx,
      });

      const order = await tx.order.create({
        data: {
          message: args.message,
          user: { connect: { id: args.userId } },
        },
      });

      const orderItemPromises = args.treatmentSessions.map(
        async (treatmentSession) => {
          const { employeeId, treatmentId, startsAt } = treatmentSession;

          // TODO: add validation so that user cannot create order on weekend and in past
          if (startsAt.toString() === "Invalid Date") {
            throw APIError.BadRequest("Invalid start date provided");
          }

          const existingSession = await tx.treatmentSession.findFirst({
            where: {
              AND: [
                { employeeId },
                { startsAt: { lte: startsAt } },
                { endsAt: { gt: startsAt } },
              ],
            },
          });

          if (existingSession !== null) {
            throw APIError.BadRequest(
              `Session from ${existingSession.startsAt} to ${existingSession.endsAt} is already booked`
            );
          }

          const employee = await getEmployeeByIdInTransaction(employeeId);

          const treatment = await getTreatmentByIdInTransaction(treatmentId);
          const endsAt = addMinutes(startsAt, treatment.duration);

          return await tx.treatmentSession.create({
            data: {
              startsAt: startsAt,
              endsAt: endsAt,
              employeeId: employee.id,
              treatmentId: treatment.id,
              orderId: order.id,
            },
          });
        }
      );

      await Promise.all(orderItemPromises);

      return { id: order.id };
    });
  }

  public async calculateTotalPrice(orderedSessions: Order["orderedSessions"]) {
    return orderedSessions.reduce((sum, { treatment }) => {
      return sum + treatment.pricePerUnit;
    }, 0);
  }
}
