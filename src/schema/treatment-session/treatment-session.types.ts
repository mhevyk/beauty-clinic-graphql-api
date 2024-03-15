import { Field, ID, ObjectType } from "type-graphql";
import { Treatment } from "../treatment/treatment.types";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field()
  session_date: Date;

  @Field(() => [String])
  booked_session_times: string[];

  @Field(() => Treatment)
  treatment: Treatment;
}
