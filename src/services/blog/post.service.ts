import { Service } from "typedi";
import { DBService } from "../db.service";

type CreatePostArgs = {
  title: string;
  content: string;
  authorId: number;
  categoryIds: number[];
};

type GetAllPostsArgs = {
  category: string;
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
