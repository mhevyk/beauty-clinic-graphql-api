import {
  Arg,
  Args,
  Ctx,
  FieldResolver,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { ServerContext } from "../../../types/types";
import {
  AuthorizedCreateOrderArgs,
  NonAuthorizedCreateOrderArgs,
  Order,
} from "./order.types";

const orderIncludeQueryOptions = {
  user: true,
  ordered_sessions: {
    include: {
      treatment: true,
      treatment_session: {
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

  @Mutation(() => Order)
  public async createAuthorizedOrder(
    @Arg("order_details") orderDetails: AuthorizedCreateOrderArgs,
    @Ctx() context: ServerContext
  ) {
    const { treatment_sessions, user_id, message } = orderDetails;

    // TODO: add checks if needed
    const order = await context.db.order.create({
      data: {
        message,
        user: { connect: { id: user_id } },
      },
    });

    const orderItemPromises = treatment_sessions.map((orderItemInput) => {
      return context.db.orderItem.create({
        data: {
          order: { connect: { id: order.id } },
          quantity: orderItemInput.quantity,
          treatment: {
            connect: {
              id: orderItemInput.treatment_id,
            },
          },
          treatment_session: {
            create: {
              session_date: orderItemInput.treatment_session_date,
              session_time: orderItemInput.treatment_session_time,
              employee: { connect: { id: orderItemInput.employee_id } },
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
  public async total_price(@Root() order: Order) {
    return order.ordered_sessions.reduce((sum, { treatment, quantity }) => {
      return sum + treatment.price_per_unit * quantity;
    }, 0);
  }
}
