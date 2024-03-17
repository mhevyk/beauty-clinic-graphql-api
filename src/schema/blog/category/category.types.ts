import { IsNotEmpty, MinLength } from "class-validator";
import { ArgsType, Field, ID, ObjectType } from "type-graphql";

@ObjectType()
export class PostCategory {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;
}

@ArgsType()
export class CreateCategoryArgs {
  @IsNotEmpty()
  @MinLength(3)
  @Field()
  name: string;
}
