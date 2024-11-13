import {
  Arg,
  Authorized,
  Ctx,
  Int,
  Mutation,
  Query,
  Resolver,
  UnauthorizedError,
} from "type-graphql";
import { Comment, CreateCommentInput } from "./comment.types";
import { ServerContext } from "../../../types/types";
import { Inject, Service } from "typedi";
import { CommentService } from "../../../services/blog/comment.service";

@Service()
@Resolver(Comment)
export class CommentResolver {
  constructor(@Inject() private readonly commentService: CommentService) {}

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

    return this.commentService.create({ ...input, userId });
  }

  @Query(() => [Comment])
  public async commentsForPost(@Arg("postId", () => Int) postId: number) {
    return await this.commentService.getAllByPostId(postId);
  }
}
