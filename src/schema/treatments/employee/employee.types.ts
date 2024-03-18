import { IsNotEmpty, MinLength } from "class-validator";
import { Field, ID, InputType, ObjectType } from "type-graphql";

@InputType()
export class CreateEmployeeInput {
  @IsNotEmpty()
  @MinLength(3)
  @Field()
  name: string;
}

@ObjectType()
export class Employee {
  @Field(() => ID)
  id: number;

  @Field()
  name: string;

  @Field()
  available: boolean;
}
