import { Field, ID, ObjectType } from "type-graphql";
import { Employee } from "../employee/employee.types";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field(() => Date)
  session_date: Date;

  @Field()
  session_time: string;

  @Field(() => Employee)
  employee: Employee;
}
