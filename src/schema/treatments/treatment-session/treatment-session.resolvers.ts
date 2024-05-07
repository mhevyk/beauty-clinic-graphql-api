import { Args, Field, Int, ObjectType, Query, Resolver } from "type-graphql";
import { Inject, Service } from "typedi";
import {
  GetAvailableTreatmentSessionHoursArgs,
  GetTreatmentSessionAvailabilityArgs,
  TreatmentSession,
} from "./treatment-session.types";
import { TreatmentSessionService } from "../../../services/treatments/treatment-session.service";

@ObjectType()
class Pair {
  @Field()
  hasSessions: boolean;

  @Field()
  day: Date;
}

@Service()
@Resolver(TreatmentSession)
export class TreatmentSessionResolver {
  constructor(
    @Inject() private readonly treatmentSessionService: TreatmentSessionService
  ) {}

  @Query(() => [Date])
  public async getAvailableTreatmentSessionHours(
    @Args() args: GetAvailableTreatmentSessionHoursArgs
  ) {
    return await this.treatmentSessionService.getAvailableTreatmentSessionHours(
      args
    );
  }

  @Query(() => [Pair])
  public async getTreatmentSessionAvailability(
    @Args() args: GetTreatmentSessionAvailabilityArgs
  ) {
    return await this.treatmentSessionService.getTreatmentSessionAvailability(
      args
    );
  }
}
