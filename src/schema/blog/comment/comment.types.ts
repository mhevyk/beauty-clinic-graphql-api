import { ArgsType, Field, ID, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { IsNotEmpty, IsInt } from "class-validator";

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

@ArgsType()
export class CreateCommentArgs {
  @IsNotEmpty()
  @Field()
  content: string;

  @IsNotEmpty()
  @IsInt()
  @Field()
  postId: number;
}
