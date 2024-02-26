import { Arg, FieldResolver, Int, Query, Resolver, Root } from "type-graphql";
import { Post } from "../schema.graphql";
import { mockPosts } from "../data";
import APIError from "../errors/APIError";

@Resolver(Post)
export default class PostResolver {
  @Query(() => [Post])
  posts(): Post[] {
    return mockPosts;
  }

  @Query(() => Post)
  post(@Arg("id") id: string) {
    const post = mockPosts[Number(id)];

    if (post === undefined) {
      throw APIError.NotFound("Post was not found");
    }

    return post;
  }

  @FieldResolver(() => Int)
  comments_count(@Root() post: Post): number {
    return post.comments.length;
  }
}
