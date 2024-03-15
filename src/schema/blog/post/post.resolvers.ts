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
import { ServerContext } from "../../../types/types";
import APIError from "../../../errors/APIError";
import { ROLES } from "../../../constants";

@Resolver(Post)
export class PostResolver {
  @Query(() => [Post])
  public async posts(@Ctx() context: ServerContext) {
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
  public async post(@Arg("id") id: number, @Ctx() context: ServerContext) {
    const post = await context.db.post.findUnique({ where: { id } });

    if (post === null) {
      throw APIError.NotFound("Post was not found");
    }

    return post;
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Post)
  public async createPost(
    @Args() args: CreatePostArgs,
    @Ctx() context: ServerContext
  ) {
    return await context.db.post.create({
      data: {
        title: args.title,
        summary: args.summary,
        content: args.content,
        author: { connect: { id: args.author_id } },
        image_url: args.image_url,
        categories: {
          connect: args.category_ids.map((categoryId) => ({ id: categoryId })),
        },
      },
    });
  }

  @FieldResolver(() => Int)
  public estimated_read_time(@Root() post: Post) {
    const MARKDOWN_PATTERN = /<\/?[^>]+(>|$)/g;
    const WORDS_PER_MINUTE_READING_SPEED = 200;

    const cleanedMakdown = post.content.replace(MARKDOWN_PATTERN, "");
    const wordsCount = cleanedMakdown.split(/\s/g).length;
    const estimatedReadTime = Math.ceil(
      wordsCount / WORDS_PER_MINUTE_READING_SPEED
    );
    return estimatedReadTime;
  }

  @FieldResolver(() => Int)
  public comments_count(@Root() post: Post) {
    return post.comments.length;
  }
}
