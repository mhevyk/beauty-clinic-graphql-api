import { Field, ID, ObjectType } from "type-graphql";

@ObjectType()
export class PostCategory {
  @Field(() => ID) id: string;
  @Field() name: string;
}
