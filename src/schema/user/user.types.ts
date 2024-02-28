import { Field, ID, ObjectType } from "type-graphql";
import { Post } from "../post/post.types";
import { UserRole } from "../role/role.types";

@ObjectType()
export class User {
  @Field(() => ID) id: string;
  @Field() username: string;
  @Field(() => [Post]) posts: Post[];
  @Field(() => UserRole) role: UserRole;
}
