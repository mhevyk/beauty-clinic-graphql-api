import { Service } from "typedi";
import { DBService } from "../db.service";
import APIError from "../../errors/APIError";

type CreatePostArgs = {
  title: string;
  summary: string;
  content: string;
  authorId: number;
  imageUrl?: string;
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
    const post = await this.db.post.findUnique({ where: { id } });

    if (post === null) {
      throw APIError.NotFound("Post was not found");
    }

    return post;
  }

  public async create(args: CreatePostArgs) {
    return await this.db.post.create({
      data: {
        title: args.title,
        summary: args.summary,
        content: args.content,
        author: { connect: { id: args.authorId } },
        imageUrl: args.imageUrl,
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
