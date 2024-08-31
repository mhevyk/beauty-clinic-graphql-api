import { Field, InputType, Int, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { IsNotEmpty } from "class-validator";
import { Post } from "../post/post.types";

@InputType()
export class ToggleLikeInput {
  @IsNotEmpty()
  @Field(() => Int)
  postId: number;

  @IsNotEmpty()
  @Field(() => Int)
  userId: number;
}

@ObjectType()
export class Like {
  @Field(() => Int)
  id: string;

  @Field(() => Int)
  userId: number;

  @Field(() => User)
  user: User;

  @Field(() => Int)
  postId: number;

  @Field(() => User)
  post: Post;

  @Field()
  createdAt: Date;
}
