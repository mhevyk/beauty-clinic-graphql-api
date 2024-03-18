import { Field, ID, InputType, Int, ObjectType } from "type-graphql";
import { User } from "../../users/user/user.types";
import { PostCategory } from "../category/category.types";
import { Comment } from "../comment/comment.types";
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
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
  summary: string;

  @IsNotEmpty()
  @Field()
  content: string;

  @IsOptional()
  @IsUrl()
  @Field({ nullable: true })
  imageUrl?: string;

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

@ObjectType()
export class Post {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field()
  summary: string;

  @Field()
  content: string;

  @Field()
  imageUrl: string;

  @Field(() => Int, {
    description: "Represents post estimated read time in minutes",
  })
  estimatedReadTime: number;

  @Field()
  createdAt: Date;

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
