import {
  Arg,
  Authorized,
  Ctx,
  FieldResolver,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
  UnauthorizedError,
} from "type-graphql";
import { ServerContext } from "../../../types/types";
import {
  CreateOrderByGuestUserInput,
  CreateOrderByAuthorizedUserInput,
  Order,
  CreateTreatmentSessionInput,
} from "./order.types";
import { UserService } from "../../users/user/user.service";
import APIError from "../../../errors/APIError";
import { Prisma, PrismaClient } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/library";
import {
  addMinutes,
  format,
  isBefore,
  isWeekend,
  set,
  startOfToday,
} from "date-fns";

const orderIncludeQueryOptions = {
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
};

type TransactionDB = Omit<
  PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends"
>;

type CreateOrderArgs = CreateOrderByAuthorizedUserInput & {
  userId: number;
};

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

@Resolver(Order)
export class OrderResolver {
  @Query(() => [Order])
  public async orders(@Ctx() context: ServerContext) {
    return await context.db.order.findMany({
      include: orderIncludeQueryOptions,
    });
  }

  @Query(() => Order)
  public async order(
    @Arg("id", () => Int) id: number,
    @Ctx() context: ServerContext
  ) {
    return await context.db.order.findUnique({
      where: { id },
      include: orderIncludeQueryOptions,
    });
  }

  @Authorized()
  @Mutation(() => Order)
  public async createOrderByAuthorizedUser(
    @Arg("input") input: CreateOrderByAuthorizedUserInput,
    @Ctx() context: ServerContext
  ) {
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    return await this.createOrder({ userId, ...input }, context);
  }

  @Mutation(() => Order)
  public async createOrderByGuestUser(
    @Arg("input") input: CreateOrderByGuestUserInput,
    @Ctx() context: ServerContext
  ) {
    const user = await UserService.findGuestUserOrCreate(
      input.email,
      input.name,
      context
    );

    return await this.createOrder({ userId: user.id, ...input }, context);
  }

  private async validateOrderItemInput(
    args: CreateTreatmentSessionInput,
    db: TransactionDB
  ) {
    const sessionDatetime = args.treatmentSessionDatetime;
    if (sessionDatetime.toString() === "Invalid Date") {
      throw APIError.BadRequest("Invalid date passed");
    }

    const formattedSessionDatetime = set(sessionDatetime, {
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

    const treatmentSession = await db.treatmentSession.findFirst({
      where: {
        AND: [
          { sessionStartDatetime: { lte: formattedSessionDatetime } },
          { sessionEndDatetime: { gt: formattedSessionDatetime } },
        ],
      },
    });

    console.log("TEST");
    console.log(formattedSessionDatetime);
    console.log(treatmentSession);

    if (treatmentSession !== null) {
      throw APIError.BadRequest(
        `Treatment session is already booked at ${format(
          sessionDatetime,
          "dd.MM.yyyy HH.mm"
        )}`
      );
    }

    const treatment = await db.treatment.findUnique({
      where: { id: args.treatmentId },
      select: { id: true, duration: true },
    });

    if (treatment === null) {
      throw APIError.BadRequest(
        `Treatment with id ${args.treatmentId} not found.`
      );
    }

    const employee = await db.employee.findUnique({
      where: { id: args.employeeId },
      select: { id: true },
    });

    if (employee === null) {
      throw APIError.BadRequest(
        `Employee with id ${args.employeeId} not found.`
      );
    }

    return {
      employeeId: employee.id,
      treatment,
      sessionDatetime: formattedSessionDatetime,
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

  private async createOrder(
    args: CreateOrderArgs,
    @Ctx() context: ServerContext
  ) {
    return await context.db.$transaction(async (db) => {
      const order = await db.order.create({
        data: {
          message: args.message,
          user: { connect: { id: args.userId } },
        },
      });

      //TODO: add server-side date validation
      const orderItemPromises = args.treatmentSessions.map(
        async (orderItemInput) => {
          const { employeeId, treatment, sessionDatetime } =
            await this.validateOrderItemInput(orderItemInput, db);

          return this.createOrderItem(
            {
              orderId: order.id,
              employeeId,
              quantity: orderItemInput.quantity,
              treatment,
              treatmentSessionDatetime: sessionDatetime,
            },
            db
          );
        }
      );

      await Promise.all(orderItemPromises);
    });
  }

  @FieldResolver()
  public async totalPrice(@Root() order: Order) {
    return order.orderedSessions.reduce(
      (sum, { treatmentSession, quantity }) => {
        const pricePerUnit = treatmentSession.treatment.pricePerUnit;
        return sum + pricePerUnit * quantity;
      },
      0
    );
  }
}
