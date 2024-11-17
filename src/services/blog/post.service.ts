import { Service } from "typedi";
import { DBService } from "../db.service";
import { convert } from "html-to-text";

type CreatePostArgs = {
  title: string;
  content: string;
  authorId: number;
  categoryIds: number[];
  wordsCount: number;
};

type GetAllPostsArgs = {
  categorySlug?: string;
  search?: string;
};

@Service()
export class PostService extends DBService {
  public async getAll(args: GetAllPostsArgs) {
    let filter: Record<string, object> = {};

    if (args.categorySlug) {
      filter.where = {
        ...filter.where,
        categories: {
          some: {
            slug: args.categorySlug,
          },
        },
      };
    }

    if (args.search) {
      filter.where = {
        ...filter.where,
        OR: [
          { title: { contains: args.search, mode: "insensitive" } },
          { content: { contains: args.search, mode: "insensitive" } },
        ],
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
    return await this.db.post.findUnique({
      where: { id },
      include: {
        author: true,
        categories: true,
        comments: {
          include: {
            user: true,
          },
        },
        likes: true,
      },
    });
  }

  public async create(args: CreatePostArgs) {
    return await this.db.post.create({
      data: {
        title: args.title,
        summary: this.parseSummary(args.content),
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

  public parseSummary(content: string) {
    const words = convert(content, {
      baseElements: {
        selectors: ["p"],
      },
      selectors: [
        { selector: "img", format: "skip" },
        { selector: "a", options: { ignoreHref: true } },
      ],
    })
      .replace(/(\r\n|\n|\s){2,}/g, "$1") // remove duplicate spaces
      .replace(/(\r\n|\n)/g, " ") // remove line breaks
      .split(" ");

    let summary = "";
    let wordIndex = 0;
    const maxChars = 131;

    do {
      if (wordIndex >= words.length) {
        break;
      }

      if (wordIndex !== 0) {
        summary += " ";
      }

      summary += words[wordIndex];
      wordIndex++;
    } while (summary.length <= maxChars);

    while (summary.endsWith(".")) {
      summary = summary.slice(0, -1);
    }

    summary += "...";

    return summary;
  }

  public extractFirstImageUrl(content: string) {
    const imgRegex = /<img.*?src="(.*?)"/;
    const match = content.match(imgRegex);

    return match ? match[1] : null;
  }
}
