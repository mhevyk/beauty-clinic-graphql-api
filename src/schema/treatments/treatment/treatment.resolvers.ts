import { Ctx, Query, Resolver } from "type-graphql";
import { ServerContext } from "../../../types/types";
import { Treatment } from "./treatment.types";

@Resolver(Treatment)
export class TreatmentResolver {
  @Query(() => [Treatment])
  public async treatments(@Ctx() context: ServerContext) {
    return await context.db.treatment.findMany();
  }
}
