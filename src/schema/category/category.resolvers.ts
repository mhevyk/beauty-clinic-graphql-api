import { Ctx, Query, Resolver } from "type-graphql";
import { PostCategory } from "./category.types";
import { ServerContext } from "../../types/types";

@Resolver(PostCategory)
export class PostCategoryResolver {
  @Query(() => [PostCategory])
  async categories(@Ctx() context: ServerContext) {
    return await context.db.postCategory.findMany();
  }
}
