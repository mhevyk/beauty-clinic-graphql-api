import { Arg, FieldResolver, Int, Query, Resolver, Root } from "type-graphql";
import { Post } from "../schema.graphql";
import APIError from "../errors/APIError";
import prisma from "../database";

@Resolver(Post)
export default class PostResolver {
  @Query(() => [Post])
  async posts() {
    return await prisma.post.findMany();
  }

  @Query(() => Post)
  async post(@Arg("id") id: string) {
    const post = await prisma.post.findFirst({ where: { id } });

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
