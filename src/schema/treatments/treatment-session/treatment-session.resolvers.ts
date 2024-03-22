import { Args, Query, Resolver } from "type-graphql";
import {
  AvailableSessionsHoursArgs,
  DateRange,
  TreatmentSession,
} from "./treatment-session.types";
import { Inject, Service } from "typedi";
import { TreatmentSessionService } from "../../../services/treatments/treatment-session.service";

@Service()
@Resolver(TreatmentSession)
export class TreatmentSessionResolver {
  constructor(
    @Inject() private readonly treatmentSessionService: TreatmentSessionService
  ) {}

  @Query(() => [DateRange])
  public async bookedSessionHours(@Args() args: AvailableSessionsHoursArgs) {
    return await this.treatmentSessionService.getBookedSessionHours(args.date);
  }
}
