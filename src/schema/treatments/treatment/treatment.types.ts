import { IsNotEmpty } from "class-validator";
import { ArgsType, Field, Float, ID, Int, ObjectType } from "type-graphql";

@ArgsType()
export class CreateTreatmentArgs {
  @IsNotEmpty()
  @Field()
  name: string;

  @IsNotEmpty()
  @Field(() => Float)
  price_per_unit: number;

  @IsNotEmpty()
  @Field(() => Int)
  duration: number;

  @IsNotEmpty()
  @Field()
  image_url: string;
}

@ObjectType()
export class Treatment {
  @Field(() => ID) id: string;
  @Field() name: string;
  @Field(() => Float) price_per_unit: number;
  @Field(() => Int) duration: number;
  @Field() image_url: string;
}
