import { ArgsType, Field, ID, Int, ObjectType } from "type-graphql";
import { User } from "../user/user.types";
import { PostCategory } from "../category/category.types";
import { Comment } from "../comment/comment.types";
import { ArrayMinSize, IsArray, IsNotEmpty } from "class-validator";

@ObjectType()
export class Post {
  @Field(() => ID) id: string;
  @Field() title: string;
  @Field() summary: string;
  @Field() content: string;
  @Field() image_url: string;
  @Field(() => Int, {
    description: "Represents post estimated read time in minutes",
  })
  estimated_read_time: number;
  @Field() created_at: Date;
  @Field(() => Int) views_count: number;
  @Field(() => Int) likes_count: number;
  @Field(() => Int) comments_count?: number;
  @Field(() => [Comment]) comments: Comment[];
  @Field(() => User) author: User;
  @Field(() => [PostCategory]) categories: PostCategory[];
}

@ArgsType()
export class CreatePostArgs {
  @IsNotEmpty()
  @Field()
  title: string;

  @IsNotEmpty()
  @Field()
  summary: string;

  @IsNotEmpty()
  @Field()
  content: string;

  @IsNotEmpty()
  @Field()
  image_url: string;

  @IsNotEmpty()
  @Field(() => Int, {
    description: "Represents post estimated read time in minutes",
  })
  estimated_read_time: number;

  @IsNotEmpty()
  @Field(() => Int)
  author_id: number;

  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(1)
  @Field(() => [Int])
  category_ids: number[];
}
