import {
  Arg,
  Args,
  Authorized,
  Ctx,
  FieldResolver,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { CreatePostArgs, Post } from "./post.types";
import { ServerContext } from "../../types/types";
import APIError from "../../errors/APIError";

@Resolver(Post)
export class PostResolver {
  @Query(() => [Post])
  async posts(@Ctx() context: ServerContext) {
    return await context.db.post.findMany({
      include: {
        author: {
          include: {
            role: true,
          },
        },
        comments: true,
        categories: true,
      },
    });
  }

  @Query(() => Post)
  async post(@Arg("id") id: number, @Ctx() context: ServerContext) {
    const post = await context.db.post.findUnique({ where: { id } });

    if (post === null) {
      throw APIError.NotFound("Post was not found");
    }

    return post;
  }

  @Authorized(["ADMIN"])
  @Mutation(() => Post)
  async createPost(
    @Args() args: CreatePostArgs,
    @Ctx() context: ServerContext
  ) {
    return await context.db.post.create({
      data: {
        title: args.title,
        summary: args.summary,
        content: args.content,
        estimated_read_time: args.estimated_read_time,
        author: { connect: { id: args.author_id } },
        image_url: args.image_url,
        categories: {
          connect: args.category_ids.map((categoryId) => ({ id: categoryId })),
        },
      },
    });
  }

  @FieldResolver(() => Int)
  comments_count(@Root() post: Post) {
    return post.comments.length;
  }
}
