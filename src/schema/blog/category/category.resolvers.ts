import {
  Arg,
  Authorized,
  FieldResolver,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import { CreateCategoryInput, PostCategory } from "./category.types";
import { ROLES } from "../../../constants";
import { Inject, Service } from "typedi";
import { CategoryService } from "../../../services/blog/category.service";
import slugify from "slugify";

@Service()
@Resolver(PostCategory)
export class PostCategoryResolver {
  constructor(@Inject() private readonly categoryService: CategoryService) {}

  @Query(() => [PostCategory])
  public async categories() {
    return await this.categoryService.getAll();
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => PostCategory, { description: "Create category for posts" })
  public async createCategory(@Arg("input") input: CreateCategoryInput) {
    return await this.categoryService.create(input);
  }

  @FieldResolver(() => String)
  public slug(@Root() post: PostCategory) {
    return slugify(post.name, { lower: true });
  }
}
