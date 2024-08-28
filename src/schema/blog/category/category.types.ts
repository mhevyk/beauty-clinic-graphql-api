import { IsString, Length } from "class-validator";
import { Field, Int, InputType, ObjectType } from "type-graphql";

@InputType()
export class CreateCategoryInput {
  @IsString()
  @Length(3, 50)
  @Field()
  name: string;
}

@ObjectType()
export class PostCategory {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  slug: string;
}
