import { ArgsType, Field, ID, InputType, Int, ObjectType } from "type-graphql";
import { Employee } from "../employee/employee.types";
import { Treatment } from "../treatment/treatment.types";
import { IsDate, IsNotEmpty } from "class-validator";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field({ nullable: true })
  sessionStartDatetime?: Date;

  @Field({ nullable: true })
  sessionEndDatetime?: Date;

  @Field()
  treatment: Treatment;

  @Field(() => Employee)
  employee: Employee;
}

@InputType()
export class CreateTreatmentSessionInput {
  @IsNotEmpty()
  @Field(() => Int)
  treatmentId: number;

  @IsNotEmpty()
  @Field(() => Int)
  employeeId: number;
}

@InputType()
export class UpdateTreatmentSessionDatetimeInput {
  @IsNotEmpty()
  @Field(() => Int)
  treatmentSessionId: number;

  @IsNotEmpty()
  @Field()
  sessionStartDatetime: Date;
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
