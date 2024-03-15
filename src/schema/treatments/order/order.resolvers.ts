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

type OrderItem = {
  treatment_session_id: number;
  quantity: number;
  employee_id: number;
};

@Resolver(Order)
export class OrderResolver {
  @Query(() => [Order])
  public async orders(@Ctx() context: ServerContext) {
    return await context.db.order.findMany({
      include: {
        ordered_sessions: {
          include: {
            employee: true,
            treatment_session: {
              include: {
                treatment: true,
              },
            },
          },
        },
        user: true,
      },
    });
  }

  @Query(() => Order)
  public async order(@Arg("id") id: number, @Ctx() context: ServerContext) {
    return await context.db.order.findUnique({
      where: {
        id,
      },
      include: {
        ordered_sessions: {
          include: {
            employee: true,
            treatment_session: {
              include: {
                treatment: true,
              },
            },
          },
        },
        user: true,
      },
    });
  }

  @Mutation(() => Order)
  public async createAuthorizedOrder(
    @Arg("order_details") orderDetails: AuthorizedCreateOrderArgs,
    @Ctx() context: ServerContext
  ) {
    const { treatment_sessions, user_id, message } = orderDetails;

    const orderItems: OrderItem[] = treatment_sessions.map((item) => ({
      treatment_session_id: item.treatment_session_id,
      quantity: item.quantity,
      employee_id: item.employee_id,
    }));

    const order = await context.db.order.create({
      data: {
        ordered_sessions: {
          createMany: {
            data: orderItems,
          },
        },
        message,
        user: { connect: { id: user_id } },
      },
    });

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
  public async total_price(@Root() post: Order) {
    return post.ordered_sessions.reduce(
      (sum, { treatment_session, quantity }) => {
        return sum + treatment_session.treatment.price_per_unit * quantity;
      },
      0
    );
  }
}
