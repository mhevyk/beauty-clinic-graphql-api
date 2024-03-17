import {
  Args,
  Authorized,
  Ctx,
  Mutation,
  Resolver,
  UnauthorizedError,
} from "type-graphql";
import { Comment, CreateCommentArgs } from "./comment.types";
import { ServerContext } from "../../../types/types";

@Resolver(Comment)
export class CommentResolver {
  @Authorized()
  @Mutation(() => Comment)
  public async createComment(
    @Args() args: CreateCommentArgs,
    @Ctx() context: ServerContext
  ) {
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    return await context.db.comment.create({
      data: {
        content: args.content,
        userId: userId,
        postId: args.postId,
      },
    });
  }
}
