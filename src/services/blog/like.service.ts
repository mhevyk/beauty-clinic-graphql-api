import { Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";

type CreateLikeArgs = {
  userId: number;
  postId: number;
};

@Service()
export class LikeService extends DBService {
  public async toggleLike(args: CreateLikeArgs) {
    const userId_postId = {
      postId: args.postId,
      userId: args.userId,
    };

    const [user, post, existingLike] = await Promise.all([
      this.db.user.findUnique({ where: { id: args.userId } }),
      this.db.post.findUnique({ where: { id: args.postId } }),
      this.db.like.findUnique({ where: { userId_postId } }),
    ]);

    if (!user) {
      throw APIError.NotFound("User not found");
    }

    if (!post) {
      throw APIError.NotFound("Post not found");
    }

    let isLikeSet;

    if (existingLike) {
      await this.db.like.delete({
        where: {
          userId_postId,
        },
      });
      isLikeSet = false;
    } else {
      await this.db.like.create({ data: userId_postId });
      isLikeSet = true;
    }

    return isLikeSet;
  }
}
