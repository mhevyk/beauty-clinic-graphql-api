import { Service } from "typedi";
import { DBService } from "../db.service";
import slugify from "slugify";

type CreateCategoryArgs = {
  name: string;
};

@Service()
export class CategoryService extends DBService {
  public async getAll() {
    return await this.db.postCategory.findMany();
  }

  public async create(args: CreateCategoryArgs) {
    return await this.db.postCategory.create({
      data: { name: args.name, slug: slugify(args.name, { lower: true }) },
    });
  }
}
