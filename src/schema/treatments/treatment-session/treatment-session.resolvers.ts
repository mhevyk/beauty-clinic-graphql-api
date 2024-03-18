import { FieldResolver, Resolver, Root } from "type-graphql";
import { TreatmentSession } from "./treatment-session.types";

@Resolver(TreatmentSession)
export class TreatmentSessionResolver {
  @FieldResolver()
  async sessionEndDate(@Root() treatmentSession: TreatmentSession) {
    const startDate = new Date(treatmentSession.sessionStartDate);
    const treatmentDurationMinutes = treatmentSession.treatment.duration;

    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + treatmentDurationMinutes);

    return endDate;
  }
}
