import { Field, ID, Int, ObjectType } from "type-graphql";
import { User } from "../user/user.types";
import { PostCategory } from "../category/category.types";
import { Comment } from "../comment/comment.types";

@ObjectType()
export class Post {
  @Field(() => ID) id: string;
  @Field() title: string;
  @Field() subtitle: string;
  @Field() content: string;
  @Field() image_url: string;
  @Field() estimated_read_time: string;
  @Field() created_at: Date;
  @Field(() => Int) views_count: number;
  @Field(() => Int) likes_count: number;
  @Field(() => Int) comments_count?: number;
  @Field(() => [Comment]) comments: Comment[];
  @Field(() => User) author: User;
  @Field(() => [PostCategory]) categories: PostCategory[];
}
