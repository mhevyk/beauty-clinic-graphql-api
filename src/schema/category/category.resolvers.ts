import { Args, Authorized, Ctx, Mutation, Query, Resolver } from "type-graphql";
import { CreateCategoryArgs, PostCategory } from "./category.types";
import { ServerContext } from "../../types/types";

@Resolver(PostCategory)
export class PostCategoryResolver {
  @Query(() => [PostCategory])
  async categories(@Ctx() context: ServerContext) {
    return await context.db.postCategory.findMany();
  }

  @Authorized(["ADMIN"])
  @Mutation(() => PostCategory, { description: "Create category for posts" })
  async createCategory(
    @Args() args: CreateCategoryArgs,
    @Ctx() context: ServerContext
  ) {
    return await context.db.postCategory.create({
      data: {
        name: args.name,
      },
    });
  }
}
