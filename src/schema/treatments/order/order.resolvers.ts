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
} from "./order.types";
import { UserService } from "../../users/user/user.service";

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

type CreateOrderArgs = CreateOrderByAuthorizedUserInput & {
  userId: number;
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

  private async createOrder(
    args: CreateOrderArgs,
    @Ctx() context: ServerContext
  ) {
    const order = await context.db.order.create({
      data: {
        message: args.message,
        user: { connect: { id: args.userId } },
      },
    });

    const orderItemPromises = args.treatmentSessions.map((orderItemInput) => {
      return context.db.orderItem.create({
        data: {
          order: { connect: { id: order.id } },
          quantity: orderItemInput.quantity,
          treatmentSession: {
            create: {
              treatment: {
                connect: {
                  id: orderItemInput.treatmentId,
                },
              },
              sessionStartDate: orderItemInput.treatmentSessionDate,
              employee: { connect: { id: orderItemInput.employeeId } },
            },
          },
        },
      });
    });

    await Promise.all(orderItemPromises);

    return order;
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
