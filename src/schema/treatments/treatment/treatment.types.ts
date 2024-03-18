import { IsDecimal, IsInt, IsNotEmpty, IsNumber, IsUrl } from "class-validator";
import { Field, Float, ID, InputType, Int, ObjectType } from "type-graphql";

@InputType()
export class CreateTreatmentInput {
  @IsNotEmpty()
  @Field()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  @Field(() => Float)
  pricePerUnit: number;

  @IsNotEmpty()
  @IsInt()
  @Field(() => Int)
  duration: number;

  @IsNotEmpty()
  @IsUrl()
  @Field()
  imageUrl: string;
}

@ObjectType()
export class Treatment {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => Float)
  pricePerUnit: number;

  @Field(() => Int)
  duration: number;

  @Field()
  imageUrl: string;
}
