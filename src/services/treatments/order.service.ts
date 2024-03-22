import { Inject, Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";
import {
  addMinutes,
  format,
  isBefore,
  isWeekend,
  set,
  startOfToday,
} from "date-fns";
import {
  CreateOrderByAuthorizedUserInput,
  CreateTreatmentSessionInput,
  Order,
} from "../../schema/treatments/order/order.types";
import { TransactionDB } from "../../types/types";
import { TreatmentService } from "./treatment.service";
import { TreatmentSessionService } from "./treatment-session.service";
import { EmployeeService } from "./employee.service";

type CreateOrderItemArgs = {
  orderId: number;
  quantity: number;
  treatment: {
    id: number;
    duration: number;
  };
  employeeId: number;
  treatmentSessionDatetime: Date;
};

type CreateOrderArgs = CreateOrderByAuthorizedUserInput & {
  userId: number;
};

@Service()
export class OrderService extends DBService {
  constructor(
    @Inject() private readonly treatmentService: TreatmentService,
    @Inject() private readonly treatmentSessionService: TreatmentSessionService,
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
            treatmentSession: {
              include: {
                employee: true,
                treatment: true,
              },
            },
          },
        },
      },
    });
  }

  public async getById(id: number) {
    const order = await this.db.order.findUnique({
      where: { id },
      include: {
        user: true,
        orderedSessions: {
          include: {
            treatmentSession: {
              include: {
                employee: true,
                treatment: true,
              },
            },
          },
        },
      },
    });

    if (order === null) {
      throw APIError.NotFound(`Order with id ${id} was not found`);
    }

    return order;
  }

  public async create(args: CreateOrderArgs) {
    return await this.db.$transaction(async (db) => {
      const order = await db.order.create({
        data: {
          message: args.message,
          user: { connect: { id: args.userId } },
        },
      });

      const orderItemPromises = args.treatmentSessions.map(
        async (orderItemInput) => {
          const validationResult = await this.validateOrderItem(orderItemInput);

          return this.createOrderItem(
            {
              orderId: order.id,
              employeeId: validationResult.employeeId,
              quantity: orderItemInput.quantity,
              treatment: validationResult.treatment,
              treatmentSessionDatetime: validationResult.sessionDatetime,
            },
            db
          );
        }
      );

      await Promise.all(orderItemPromises);

      return { id: order.id };
    });
  }

  public async calculateTotalPrice(orderedSessions: Order["orderedSessions"]) {
    return orderedSessions.reduce((sum, { treatmentSession, quantity }) => {
      const pricePerUnit = treatmentSession.treatment.pricePerUnit;
      return sum + pricePerUnit * quantity;
    }, 0);
  }

  private async validateTreatment(employeeId: number) {
    return await this.treatmentService.getById(employeeId);
  }

  private async validateSessionDateTime(datetime: Date) {
    if (datetime.toString() === "Invalid Date") {
      throw APIError.BadRequest("Invalid date passed");
    }

    const formattedSessionDatetime = set(datetime, {
      seconds: 0,
      milliseconds: 0,
    });

    if (isBefore(formattedSessionDatetime, startOfToday())) {
      throw APIError.BadRequest(
        "Session date is already passed, try to pass future date instead"
      );
    }

    if (isWeekend(formattedSessionDatetime)) {
      throw APIError.BadRequest("Session cannot be created at weekend");
    }

    const treatmentSession = await this.treatmentSessionService.findByTimeRange(
      datetime
    );

    if (treatmentSession !== null) {
      throw APIError.BadRequest(
        `Treatment session is already booked at ${format(
          datetime,
          "dd.MM.yyyy HH.mm"
        )}`
      );
    }

    return formattedSessionDatetime;
  }

  private async validateEmployee(employeeId: number) {
    return await this.employeeService.getById(employeeId);
  }

  private async validateOrderItem(args: CreateTreatmentSessionInput) {
    const sessionDatetime = await this.validateSessionDateTime(
      args.treatmentSessionDatetime
    );
    const treatment = await this.validateTreatment(args.treatmentId);
    const employee = await this.validateEmployee(args.employeeId);

    return {
      employeeId: employee.id,
      treatment,
      sessionDatetime,
    };
  }

  private async createOrderItem(args: CreateOrderItemArgs, db: TransactionDB) {
    return await db.orderItem.create({
      data: {
        order: { connect: { id: args.orderId } },
        quantity: args.quantity,
        treatmentSession: {
          create: {
            treatment: { connect: { id: args.treatment.id } },
            sessionStartDatetime: args.treatmentSessionDatetime,
            sessionEndDatetime: addMinutes(
              args.treatmentSessionDatetime,
              args.treatment.duration
            ),
            employee: { connect: { id: args.employeeId } },
          },
        },
      },
    });
  }
}
