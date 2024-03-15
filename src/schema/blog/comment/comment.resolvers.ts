import { Args, Authorized, Ctx, Mutation, Resolver } from "type-graphql";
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
    return await context.db.comment.create({
      data: {
        content: args.content,
        user_id: context.user.userId,
        post_id: args.post_id,
      },
    });
  }
}
