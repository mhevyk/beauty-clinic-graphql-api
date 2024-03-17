import { IsDecimal, IsInt, IsNotEmpty, IsUrl } from "class-validator";
import { ArgsType, Field, Float, ID, Int, ObjectType } from "type-graphql";

@ArgsType()
export class CreateTreatmentArgs {
  @IsNotEmpty()
  @Field()
  name: string;

  @IsNotEmpty()
  @IsDecimal()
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
