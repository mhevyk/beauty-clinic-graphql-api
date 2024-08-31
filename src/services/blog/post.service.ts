import { Service } from "typedi";
import { DBService } from "../db.service";

type CreatePostArgs = {
  title: string;
  summary: string;
  content: string;
  authorId: number;
  categoryIds: number[];
  wordsCount: number;
};

type GetAllPostsArgs = {
  category?: string;
};

@Service()
export class PostService extends DBService {
  public async getAll(args: GetAllPostsArgs) {
    let filter;

    if (args.category) {
      filter = {
        where: {
          categories: {
            some: {
              slug: args.category,
            },
          },
        },
      };
    }

    return await this.db.post.findMany({
      include: {
        author: true,
        categories: true,
        comments: true,
        likes: true,
      },
      ...filter,
    });
  }

  public async getById(id: number) {
    return await this.db.post.findUnique({ where: { id } });
  }

  public async create(args: CreatePostArgs) {
    return await this.db.post.create({
      data: {
        title: args.title,
        summary: args.summary,
        content: args.content,
        author: { connect: { id: args.authorId } },
        categories: {
          connect: args.categoryIds.map((categoryId) => ({ id: categoryId })),
        },
        wordsCount: args.wordsCount,
      },
    });
  }

  public calculateEstimatedReadTime(wordsCount: number) {
    const WORDS_PER_MINUTE_READING_SPEED = 200;

    return Math.ceil(wordsCount / WORDS_PER_MINUTE_READING_SPEED);
  }
}
