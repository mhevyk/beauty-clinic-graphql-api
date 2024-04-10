import { Inject, Service } from "typedi";
import { DBService } from "../db.service";
import {
  CreateOrderByAuthorizedUserInput,
  CreateOrderTreatmentSessionInput,
  Order,
} from "../../schema/treatments/order/order.types";
import { TreatmentSessionService } from "./treatment-session.service";
import APIError from "../../errors/APIError";

type CreateOrderItemArgs = {
  orderId: number;
  quantity: number;
  treatmentSessionId: number;
};

type CreateOrderArgs = CreateOrderByAuthorizedUserInput & {
  userId: number;
};

@Service()
export class OrderService extends DBService {
  constructor(
    @Inject() private readonly treatmentSessionService: TreatmentSessionService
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
    return await this.db.order.findUnique({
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
  }

  public async create(args: CreateOrderArgs) {
    return await this.db.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          message: args.message,
          user: { connect: { id: args.userId } },
        },
      });

      const createOrderItemWithinTransation = this.createOrderItem.bind({
        db: tx,
      });

      const orderItemPromises = args.treatmentSessions.map(
        async (orderItemInput) => {
          await this.validateOrderItem(orderItemInput);

          return await createOrderItemWithinTransation({
            orderId: order.id,
            treatmentSessionId: orderItemInput.treatmentSessionId,
            quantity: orderItemInput.quantity,
          });
        }
      );

      await Promise.all(orderItemPromises);

      return { id: order.id };
    });
  }

  private async validateOrderItem(orderItem: CreateOrderTreatmentSessionInput) {
    const isTreatmentSessionAvailable =
      await this.treatmentSessionService.checkAvailableById(
        orderItem.treatmentSessionId
      );

    if (isTreatmentSessionAvailable) {
      throw APIError.BadRequest(
        `Treatment session with id "${orderItem.treatmentSessionId}" don't have start and end time so it cannot be ordered!`
      );
    }
  }

  public async calculateTotalPrice(orderedSessions: Order["orderedSessions"]) {
    return orderedSessions.reduce((sum, { treatmentSession, quantity }) => {
      const pricePerUnit = treatmentSession.treatment.pricePerUnit;
      return sum + pricePerUnit * quantity;
    }, 0);
  }

  private async createOrderItem(args: CreateOrderItemArgs) {
    return await this.db.orderItem.create({
      data: {
        order: { connect: { id: args.orderId } },
        quantity: args.quantity,
        treatmentSession: { connect: { id: args.treatmentSessionId } },
      },
    });
  }
}
