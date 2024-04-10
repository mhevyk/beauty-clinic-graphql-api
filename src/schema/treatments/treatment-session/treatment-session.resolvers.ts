import { Arg, Args, Mutation, Query, Resolver } from "type-graphql";
import {
  AvailableSessionsHoursArgs,
  CreateTreatmentSessionInput,
  DateRange,
  TreatmentSession,
  UpdateTreatmentSessionDatetimeInput,
} from "./treatment-session.types";
import { Inject, Service } from "typedi";
import { TreatmentSessionService } from "../../../services/treatments/treatment-session.service";

@Service()
@Resolver(TreatmentSession)
export class TreatmentSessionResolver {
  constructor(
    @Inject() private readonly treatmentSessionService: TreatmentSessionService
  ) {}

  @Query(() => [TreatmentSession])
  public async treatmentSessions() {
    return await this.treatmentSessionService.getAll();
  }

  @Query(() => [TreatmentSession])
  public async availableTreatmentSessions() {
    return await this.treatmentSessionService.getAllAvailable();
  }

  @Query(() => [DateRange])
  public async bookedSessionHours(@Args() args: AvailableSessionsHoursArgs) {
    return await this.treatmentSessionService.getBookedSessionHours(args.date);
  }

  @Mutation(() => TreatmentSession)
  public async createTreatmentSession(@Arg('input') input: CreateTreatmentSessionInput) {
    return await this.treatmentSessionService.create(input);
  }

  @Mutation(() => TreatmentSession)
  public async updateTreatmentSessionDatetime(@Arg('input') input: UpdateTreatmentSessionDatetimeInput) {
    return await this.treatmentSessionService.updateDatetimeById(input);
  }
}
