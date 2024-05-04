import { ArrayMinSize, IsNotEmpty, MinLength } from "class-validator";
import { Field, ID, InputType, Int, ObjectType } from "type-graphql";
import { Treatment } from "../treatment/treatment.types";
import { TreatmentSession } from "../treatment-session/treatment-session.types";

@InputType()
export class CreateEmployeeInput {
  @IsNotEmpty()
  @MinLength(3)
  @Field()
  name: string;

  @IsNotEmpty()
  @ArrayMinSize(1)
  @Field(() => [Int])
  treatmentIds: number[];
}

@ObjectType()
export class Employee {
  @Field(() => ID)
  id: number;

  @Field()
  name: string;

  @Field(() => [Treatment])
  treatments: Treatment[];

  @Field(() => [TreatmentSession])
  treatmentSessions: TreatmentSession[];
}
