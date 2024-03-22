import { Arg, Authorized, Mutation, Query, Resolver } from "type-graphql";
import { CreateCategoryInput, PostCategory } from "./category.types";
import { ROLES } from "../../../constants";
import { Inject, Service } from "typedi";
import { CategoryService } from "../../../services/blog/category.service";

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
}
