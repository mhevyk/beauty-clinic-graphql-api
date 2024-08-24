import { Field, ID, InputType, Int, ObjectType, ArgsType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { PostCategory } from "../category/category.types";
import { Comment } from "../comment/comment.types";
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  Length,
} from "class-validator";

@InputType()
export class CreatePostInput {
  @IsString()
  @Length(3, 100)
  @Field()
  title: string;

  @IsNotEmpty()
  @Field()
  content: string;

  @IsNotEmpty()
  @IsInt()
  @Field(() => Int)
  authorId: number;

  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(1)
  @Field(() => [Int])
  categoryIds: number[];
}

@ArgsType()
export class GetAllPostsArgs {
  @Field(() => String)
  category: string;
}

@ObjectType()
export class Post {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field()
  content: string;

  @Field(() => Int, {
    description: "Represents post estimated read time in minutes",
  })
  estimatedReadTime: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => Int)
  viewsCount: number;

  @Field(() => Int)
  likesCount: number;

  @Field(() => Int)
  commentsCount: number;

  @Field(() => [Comment])
  comments: Comment[];

  @Field(() => User)
  author: User;

  @Field(() => [PostCategory])
  categories: PostCategory[];
}
