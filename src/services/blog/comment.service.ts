import { Service } from "typedi";
import { DBService } from "../db.service";

type CreateCommentArgs = {
  content: string;
  userId: number;
  postId: number;
};

@Service()
export class CommentService extends DBService {
  public async create(args: CreateCommentArgs) {
    return await this.db.comment.create({
      data: {
        content: args.content,
        userId: args.userId,
        postId: args.postId,
      },
    });
  }

  public async getAllByPostId(postId: number) {
    return await this.db.comment.findMany({
      where: { postId },
      include: {
        user: true,
      },
    });
  }
}
