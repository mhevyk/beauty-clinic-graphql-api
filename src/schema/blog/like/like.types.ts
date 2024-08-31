import { Field, InputType, Int, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { IsNotEmpty } from "class-validator";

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

  @Field(() => User)
  user: User;

  @Field()
  createdAt: Date;
}
