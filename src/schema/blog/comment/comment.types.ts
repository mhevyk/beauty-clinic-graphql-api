import { Field, ID, InputType, Int, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { IsNotEmpty, IsInt } from "class-validator";

@InputType()
export class CreateCommentInput {
  @IsNotEmpty()
  @Field()
  content: string;

  @IsNotEmpty()
  @IsInt()
  @Field(() => Int)
  postId: number;
}

@ObjectType()
export class Comment {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field(() => User)
  user: User;

  @Field()
  createdAt: Date;
}
