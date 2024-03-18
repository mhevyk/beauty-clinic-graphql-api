import {
  Arg,
  Authorized,
  Ctx,
  Mutation,
  Resolver,
  UnauthorizedError,
} from "type-graphql";
import { Comment, CreateCommentInput } from "./comment.types";
import { ServerContext } from "../../../types/types";

@Resolver(Comment)
export class CommentResolver {
  @Authorized()
  @Mutation(() => Comment)
  public async createComment(
    @Arg("input") input: CreateCommentInput,
    @Ctx() context: ServerContext
  ) {
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    return await context.db.comment.create({
      data: {
        content: input.content,
        userId: userId,
        postId: input.postId,
      },
    });
  }
}
