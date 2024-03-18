import { IsString, Length } from "class-validator";
import { Field, ID, InputType, ObjectType } from "type-graphql";

@InputType()
export class CreateCategoryInput {
  @IsString()
  @Length(3, 50)
  @Field()
  name: string;
}

@ObjectType()
export class PostCategory {
  @Field(() => ID)
  id: number;

  @Field()
  name: string;
}
