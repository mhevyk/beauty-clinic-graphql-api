import { Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";

type CreateLikeArgs = {
  postId: number;
  isLiked: boolean;
};

@Service()
export class LikeService extends DBService {
  public async getLikeDetails(postId: number, userId?: number) {
    const isLikedPromise = userId
      ? this.db.like.findUnique({
          where: {
            userId_postId: {
              postId,
              userId,
            },
          },
        })
      : Promise.resolve(null);

    const likesCountPromise = this.db.like.count({ where: { postId } });

    const [likesCount, isLiked] = await Promise.all([
      likesCountPromise,
      isLikedPromise,
    ]);

    return {
      likesCount,
      isLiked: isLiked !== null,
    };
  }

  public async setLike(args: CreateLikeArgs, userId: number) {
    const userId_postId = {
      postId: args.postId,
      userId: userId,
    };

    const [user, post, existingLike] = await Promise.all([
      this.db.user.findUnique({ where: { id: userId } }),
      this.db.post.findUnique({ where: { id: args.postId } }),
      this.db.like.findUnique({ where: { userId_postId } }),
    ]);

    if (!user) {
      throw APIError.NotFound("User not found");
    }

    if (!post) {
      throw APIError.NotFound("Post not found");
    }

    if (existingLike && !args.isLiked) {
      await this.db.like.delete({ where: { userId_postId } });
    } else if (!existingLike && args.isLiked) {
      await this.db.like.create({ data: userId_postId });
    }
  }
}
