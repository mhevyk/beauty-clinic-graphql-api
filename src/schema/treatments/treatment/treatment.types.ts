import { IsInt, IsNotEmpty, IsNumber, IsOptional, Min } from "class-validator";
import {
  ArgsType,
  Field,
  Float,
  ID,
  InputType,
  Int,
  ObjectType,
} from "type-graphql";

@ArgsType()
export class GetTreatmentsArgs {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  limit?: number;
}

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

  @IsOptional()
  @Field({ nullable: true })
  imageUrl?: string;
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

  @Field({ nullable: true })
  imageUrl?: string;
}
