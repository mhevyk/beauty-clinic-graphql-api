import {
  Arg,
  Ctx,
  FieldResolver,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { Post } from "./post.types";
import { ServerContext } from "../../types/types";
import APIError from "../../errors/APIError";

@Resolver(Post)
export class PostResolver {
  @Query(() => [Post])
  async posts(@Ctx() context: ServerContext) {
    return await context.db.post.findMany();
  }

  @Query(() => Post)
  async post(@Arg("id") id: number, @Ctx() context: ServerContext) {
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
