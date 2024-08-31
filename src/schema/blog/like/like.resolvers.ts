import {
  Arg,
  Mutation,
  Resolver,
} from "type-graphql";
import { Inject, Service } from "typedi";
import { Like, ToggleLikeInput } from "./like.types";
import { LikeService } from "../../../services/blog/like.service";

@Service()
@Resolver(Like)
export class LikeResolver {
  constructor(@Inject() private readonly likeService: LikeService) {
  }

  @Mutation(() => Boolean)
  public async toggleLike(@Arg("input") input: ToggleLikeInput,
  ) {
    return this.likeService.toggleLike(input);
  }
}
