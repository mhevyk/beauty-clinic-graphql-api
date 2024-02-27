import { Field, ID, ObjectType } from "type-graphql";
import { User } from "../user/user.types";

@ObjectType()
export class Comment {
  @Field(() => ID) id: string;
  @Field() content: string;
  @Field() user_id: string;
  @Field(() => User) user: User;
}
