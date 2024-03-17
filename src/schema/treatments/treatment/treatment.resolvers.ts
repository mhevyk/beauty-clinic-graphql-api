import { Args, Authorized, Ctx, Mutation, Query, Resolver } from "type-graphql";
import { ServerContext } from "../../../types/types";
import { CreateTreatmentArgs, Treatment } from "./treatment.types";
import { ROLES } from "../../../constants";

@Resolver(Treatment)
export class TreatmentResolver {
  @Query(() => [Treatment])
  public async treatments(@Ctx() context: ServerContext) {
    return await context.db.treatment.findMany();
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Treatment)
  public async createTreatment(
    @Args() args: CreateTreatmentArgs,
    @Ctx() context: ServerContext
  ) {
    return await context.db.treatment.create({
      data: {
        name: args.name,
        duration: args.duration,
        image_url: args.image_url,
        price_per_unit: args.price_per_unit,
      },
    });
  }
}
