import {
  Arg,
  Authorized,
  Ctx,
  FieldResolver,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { CreatePostInput, Post } from "./post.types";
import { ServerContext } from "../../../types/types";
import APIError from "../../../errors/APIError";
import { ROLES } from "../../../constants";

@Resolver(Post)
export class PostResolver {
  @Query(() => [Post])
  public async posts(@Ctx() context: ServerContext) {
    return await context.db.post.findMany({
      include: {
        author: true,
        comments: true,
        categories: true,
      },
    });
  }

  @Query(() => Post)
  public async post(
    @Arg("id", () => Int) id: number,
    @Ctx() context: ServerContext
  ) {
    const post = await context.db.post.findUnique({ where: { id } });

    if (post === null) {
      throw APIError.NotFound("Post was not found");
    }

    return post;
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => Post)
  public async createPost(
    @Arg("input") input: CreatePostInput,
    @Ctx() context: ServerContext
  ) {
    return await context.db.post.create({
      data: {
        title: input.title,
        summary: input.summary,
        content: input.content,
        author: { connect: { id: input.authorId } },
        imageUrl: input.imageUrl,
        categories: {
          connect: input.categoryIds.map((categoryId) => ({ id: categoryId })),
        },
      },
    });
  }

  @FieldResolver(() => Int)
  public estimatedReadTime(@Root() post: Post) {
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
  public commentsCount(@Root() post: Post) {
    return post.comments.length;
  }
}
