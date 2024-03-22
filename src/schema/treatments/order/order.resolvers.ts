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
  CreateOrderResponse,
} from "./order.types";
import { Inject, Service } from "typedi";
import { OrderService } from "../../../services/treatments/order.service";
import { UserService } from "../../../services/users/user.service";

@Service()
@Resolver(Order)
export class OrderResolver {
  constructor(
    @Inject() private readonly orderService: OrderService,
    @Inject() private readonly userService: UserService
  ) {}

  @Query(() => [Order])
  public async orders() {
    return await this.orderService.getAll();
  }

  @Query(() => Order)
  public async order(@Arg("id", () => Int) id: number) {
    return await this.orderService.getById(id);
  }

  @Authorized()
  @Mutation(() => CreateOrderResponse)
  public async createOrderByAuthorizedUser(
    @Arg("input") input: CreateOrderByAuthorizedUserInput,
    @Ctx() context: ServerContext
  ) {
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    return await this.orderService.create({ userId, ...input });
  }

  @Mutation(() => CreateOrderResponse)
  public async createOrderByGuestUser(
    @Arg("input") input: CreateOrderByGuestUserInput
  ) {
    const user = await this.userService.findGuestOrCreate(
      input.email,
      input.name
    );

    return await this.orderService.create({ userId: user.id, ...input });
  }

  @FieldResolver()
  public async totalPrice(@Root() order: Order) {
    return this.orderService.calculateTotalPrice(order.orderedSessions);
  }
}
