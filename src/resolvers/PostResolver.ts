import {
  Arg,
  Ctx,
  FieldResolver,
  Int,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { Post } from "../schema.graphql";
import APIError from "../errors/APIError";
import { ServerContext } from "../types";

@Resolver(Post)
export default class PostResolver {
  @Query(() => [Post])
  async posts(@Ctx() context: ServerContext) {
    return await context.db.post.findMany();
  }

  @Query(() => Post)
  async post(@Arg("id") id: string, @Ctx() context: ServerContext) {
    const post = await context.db.post.findUnique({ where: { id } });

    if (post === null) {
      throw APIError.NotFound("Post was not found");
    }

    return post;
  }

  @FieldResolver(() => Int)
  async comments_count(@Root() post: Post) {
    return post.comments.length;
  }
}
