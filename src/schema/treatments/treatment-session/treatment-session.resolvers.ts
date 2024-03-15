import { Args, ArgsType, Ctx, Field, ID, Query, Resolver } from "type-graphql";
import { ServerContext } from "../../../types/types";
import { TreatmentSession } from "./treatment-session.types";

@ArgsType()
export class BookedTreatmentSessionHoursArgs {
  @Field(() => ID)
  treatment_id: number;

  @Field()
  date: Date;
}

@Resolver(TreatmentSession)
export class TreatmentSessionResolver {
  @Query(() => [String])
  public async bookedTreatmentSessionHours(
    @Args() args: BookedTreatmentSessionHoursArgs,
    @Ctx() context: ServerContext
  ) {
    return context.db.treatmentSession.findFirst({
      where: {
        treatment_id: args.treatment_id,
        session_date: new Date(), // TODO: filter date correctly
      },
      select: {
        booked_session_times,
      },
    });
  }
}
