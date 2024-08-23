import { Service } from "typedi";
import { DBService } from "../db.service";

type CreatePostArgs = {
  title: string;
  content: string;
  authorId: number;
  categoryIds: number[];
};

@Service()
export class PostService extends DBService {
  public async getAll() {
    return await this.db.post.findMany({
      include: {
        author: true,
        categories: true,
        comments: true,
      },
    });
  }

  public async getById(id: number) {
    return await this.db.post.findUnique({ where: { id } });
  }

  public async create(args: CreatePostArgs) {
    return await this.db.post.create({
      data: {
        title: args.title,
        content: args.content,
        author: { connect: { id: args.authorId } },
        categories: {
          connect: args.categoryIds.map((categoryId) => ({ id: categoryId })),
        },
      },
    });
  }

  public calculateEstimatedReadTime(content: string) {
    const MARKDOWN_PATTERN = /<\/?[^>]+(>|$)/g;
    const WORDS_PER_MINUTE_READING_SPEED = 200;

    const cleanedMakdown = content.replace(MARKDOWN_PATTERN, "");
    const wordsCount = cleanedMakdown.split(/\s/g).length;
    const estimatedReadTime = Math.ceil(
      wordsCount / WORDS_PER_MINUTE_READING_SPEED
    );

    return estimatedReadTime;
  }
}
