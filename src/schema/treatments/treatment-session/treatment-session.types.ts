import { Field, ID, ObjectType } from "type-graphql";
import { Employee } from "../employee/employee.types";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field(() => Date)
  sessionDate: Date;

  @Field()
  sessionTime: string;

  @Field(() => Employee)
  employee: Employee;
}
