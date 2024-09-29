import { Field, InputType, Int, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { IsNotEmpty, IsOptional } from "class-validator";
import { Post } from "../post/post.types";

@InputType()
export class SetLikeInput {
  @IsNotEmpty()
  @Field(() => Int)
  postId: number;

  @IsNotEmpty()
  @Field()
  isLiked: boolean;
}

@InputType()
export class LikeDetailsInput {
  @IsNotEmpty()
  @Field(() => Int)
  postId: number;

  @IsOptional()
  @Field(() => Int, { nullable: true })
  userId?: number;
}

@ObjectType()
export class LikeDetails {
  @Field(() => Int)
  likesCount: number;

  @Field()
  isLiked: boolean;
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
