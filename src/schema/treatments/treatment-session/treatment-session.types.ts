import { ArgsType, Field, ID, Int, ObjectType } from "type-graphql";
import { Employee } from "../employee/employee.types";
import { Treatment } from "../treatment/treatment.types";
import { IsDate, IsNotEmpty } from "class-validator";

@ObjectType()
export class TreatmentSession {
  @Field(() => ID)
  id: number;

  @Field()
  startsAt: Date;

  @Field()
  endsAt: Date;

  @Field()
  treatment: Treatment;

  @Field(() => Employee)
  employee: Employee;
}

@ArgsType()
export class GetAvailableTreatmentSessionHoursArgs {
  @Field()
  day: Date;

  @IsNotEmpty()
  @Field(() => Int)
  employeeId: number;
}

@ArgsType()
export class GetTreatmentSessionAvailabilityArgs {
  @IsNotEmpty()
  @Field(() => Int)
  employeeId: number;

  @IsNotEmpty()
  @IsDate()
  @Field()
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Field()
  endDate: Date;
}
