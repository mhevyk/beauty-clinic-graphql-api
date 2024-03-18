import {
  Arg,
  Args,
  Authorized,
  Ctx,
  Mutation,
  Query,
  Resolver,
} from "type-graphql";
import { ServerContext } from "../../../types/types";
import { CreateTreatmentInput, Treatment } from "./treatment.types";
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
    @Arg("input") input: CreateTreatmentInput,
    @Ctx() context: ServerContext
  ) {
    return await context.db.treatment.create({
      data: {
        name: input.name,
        duration: input.duration,
        imageUrl: input.imageUrl,
        pricePerUnit: input.pricePerUnit,
      },
    });
  }
}
