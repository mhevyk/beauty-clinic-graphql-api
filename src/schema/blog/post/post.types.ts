import { Field, ID, InputType, Int, ObjectType, ArgsType } from "type-graphql";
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
  Length,
} from "class-validator";
import { Like } from "../like/like.types";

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
  @Field()
  wordsCount: number;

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
  @IsOptional()
  @Field(() => String, {
    nullable: true,
    description: "Category should be exactly macthed to filter correctly",
  })
  categorySlug?: string;

  @IsOptional()
  @Field(() => String, {
    nullable: true,
    description: "Search by title or content, search algorithm is case insensitive contains",
  })
  search?: string;
}

@ObjectType()
export class Post {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field()
  summary: string;

  @Field({ nullable: true })
  image?: string;

  @Field()
  content: string;

  @Field()
  wordsCount: number;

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

  @Field(() => Boolean)
  isLiked: boolean;

  @Field(() => Int)
  likesCount: number;

  @Field(() => [Like])
  likes: Like[];

  @Field(() => Int)
  commentsCount: number;

  @Field(() => [Comment])
  comments: Comment[];

  @Field(() => User)
  author: User;

  @Field(() => [PostCategory])
  categories: PostCategory[];
}
