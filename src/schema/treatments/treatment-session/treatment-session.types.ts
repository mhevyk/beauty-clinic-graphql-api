import { Field, ID, ObjectType } from "type-graphql";
import { Employee } from "../employee/employee.types";
import { Treatment } from "../treatment/treatment.types";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field(() => Date)
  sessionStartDate: Date;

  @Field(() => Date)
  sessionEndDate: Date;

  @Field()
  treatment: Treatment;

  @Field(() => Employee)
  employee: Employee;
}
