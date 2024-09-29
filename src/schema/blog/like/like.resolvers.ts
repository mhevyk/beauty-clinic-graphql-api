import {
  Arg,
  Authorized,
  Ctx,
  Mutation,
  Query,
  Resolver,
  UnauthorizedError,
} from "type-graphql";
import { Inject, Service } from "typedi";
import {
  Like,
  LikeDetails,
  LikeDetailsInput,
  SetLikeInput,
} from "./like.types";
import { LikeService } from "../../../services/blog/like.service";
import { ServerContext } from "../../../types/types";

@Service()
@Resolver(Like)
export class LikeResolver {
  constructor(@Inject() private readonly likeService: LikeService) {}

  @Query(() => LikeDetails)
  public async likeDetails(@Arg("input") args: LikeDetailsInput) {
    return await this.likeService.getLikeDetails(args.postId, args.userId);
  }

  @Authorized()
  @Mutation(() => Boolean)
  public async setLike(
    @Arg("input") input: SetLikeInput,
    @Ctx() context: ServerContext
  ) {
    const userId = context.user?.userId;

    if (!userId) {
      throw new UnauthorizedError();
    }

    await this.likeService.setLike(input, userId);
    return true;
  }
}
