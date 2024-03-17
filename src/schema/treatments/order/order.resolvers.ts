import {
  Arg,
  Args,
  Authorized,
  Ctx,
  FieldResolver,
  Mutation,
  Query,
  Resolver,
  Root,
  UnauthorizedError,
} from "type-graphql";
import { ServerContext } from "../../../types/types";
import {
  AuthorizedCreateOrderArgs,
  NonAuthorizedCreateOrderArgs,
  Order,
} from "./order.types";

const orderIncludeQueryOptions = {
  user: true,
  orderedSessions: {
    include: {
      treatment: true,
      treatmentSession: {
        include: {
          employee: true,
        },
      },
    },
  },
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
  public async order(@Arg("id") id: number, @Ctx() context: ServerContext) {
    return await context.db.order.findUnique({
      where: { id },
      include: orderIncludeQueryOptions,
    });
  }

  @Authorized()
  @Mutation(() => Order)
  public async createAuthorizedOrder(
    @Arg("orderDetails") orderDetails: AuthorizedCreateOrderArgs,
    @Ctx() context: ServerContext
  ) {
    const { treatmentSessions, message } = orderDetails;
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    // TODO: add checks if needed
    const order = await context.db.order.create({
      data: {
        message,
        user: { connect: { id: userId } },
      },
    });

    const orderItemPromises = treatmentSessions.map((orderItemInput) => {
      return context.db.orderItem.create({
        data: {
          order: { connect: { id: order.id } },
          quantity: orderItemInput.quantity,
          treatment: {
            connect: {
              id: orderItemInput.treatmentId,
            },
          },
          treatmentSession: {
            create: {
              sessionDate: orderItemInput.treatmentSessionDate,
              sessionTime: orderItemInput.treatmentSessionTime,
              employee: { connect: { id: orderItemInput.employeeId } },
            },
          },
        },
      });
    });

    await Promise.all(orderItemPromises);

    return order;
  }

  @Mutation(() => String)
  public async createOrder(
    @Args() args: NonAuthorizedCreateOrderArgs,
    @Ctx() context: ServerContext
  ) {
    // TODO: complete logic of creating order for unathorized user
    return "not-authorized";
  }

  @FieldResolver()
  public async totalPrice(@Root() order: Order) {
    return order.orderedSessions.reduce((sum, { treatment, quantity }) => {
      return sum + treatment.pricePerUnit * quantity;
    }, 0);
  }
}
