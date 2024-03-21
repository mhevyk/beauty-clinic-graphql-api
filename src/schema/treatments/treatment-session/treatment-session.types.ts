import { ArgsType, Field, ID, ObjectType } from "type-graphql";
import { Employee } from "../employee/employee.types";
import { Treatment } from "../treatment/treatment.types";
import { IsDate, IsNotEmpty } from "class-validator";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field()
  sessionStartDatetime: Date;

  @Field()
  sessionEndDatetime: Date;

  @Field()
  treatment: Treatment;

  @Field(() => Employee)
  employee: Employee;
}

@ArgsType()
export class AvailableSessionsHoursArgs {
  @Field()
  @IsDate()
  @IsNotEmpty()
  date: Date;
}

@ObjectType()
export class DateRange {
  @Field()
  start: Date;

  @Field()
  end: Date;
}
