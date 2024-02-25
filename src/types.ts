import { Field, ID, Int, ObjectType } from "type-graphql";

@ObjectType()
export class PostCategory {
  @Field(() => ID) id: string;
  @Field() name: string;
}

@ObjectType()
export class User {
  @Field(() => ID) id: string;
  @Field() name: string;
  @Field(() => [Post]) posts: Post[];
}

@ObjectType()
export class Comment {
  @Field(() => ID) id: string;
  @Field() content: string;
  @Field() user_id: string;
  @Field(() => User) user: User;
}

@ObjectType()
export class Post {
  @Field(() => ID) id: string;
  @Field() title: string;
  @Field() subtitle: string;
  @Field() content: string;
  @Field() image_url: string;
  @Field({ nullable: true }) estimated_read_time: string;
  @Field() created_at: Date;
  @Field(() => Int) views_count: number;
  @Field(() => Int) likes_count: number;
  @Field(() => [Comment]) comments: Comment[];
  @Field(() => User) author: User;
  @Field(() => [PostCategory]) categories: PostCategory[];
}
