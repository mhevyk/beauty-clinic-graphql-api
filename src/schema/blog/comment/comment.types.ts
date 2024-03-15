import { ArgsType, Field, ID, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { IsNotEmpty } from "class-validator";

@ObjectType()
export class Comment {
  @Field(() => ID) id: string;
  @Field() content: string;
  @Field() user_id: string;
  @Field(() => User) user: User;
}

@ArgsType()
export class CreateCommentArgs {
  @IsNotEmpty()
  @Field()
  content: string;

  @IsNotEmpty()
  @Field()
  post_id: number;
}
