import { Field, Float, ID, ObjectType } from "type-graphql";

@ObjectType()
export class Treatment {
  @Field(() => ID) id: string;
  @Field(() => Float) price_per_unit: number;
  @Field() duration: string;
  @Field() image_url: string;
}
