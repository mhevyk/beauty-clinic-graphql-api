import { Arg, Authorized, Ctx, Mutation, Query, Resolver } from "type-graphql";
import { CreateCategoryInput, PostCategory } from "./category.types";
import { ServerContext } from "../../../types/types";
import { ROLES } from "../../../constants";

@Resolver(PostCategory)
export class PostCategoryResolver {
  @Query(() => [PostCategory])
  public async categories(@Ctx() context: ServerContext) {
    return await context.db.postCategory.findMany();
  }

  @Authorized([ROLES.ADMIN])
  @Mutation(() => PostCategory, { description: "Create category for posts" })
  public async createCategory(
    @Arg("input") input: CreateCategoryInput,
    @Ctx() context: ServerContext
  ) {
    return await context.db.postCategory.create({
      data: { name: input.name },
    });
  }
}
