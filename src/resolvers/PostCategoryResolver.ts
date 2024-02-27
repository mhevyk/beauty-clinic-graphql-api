import { Ctx, Query, Resolver } from "type-graphql";
import { PostCategory } from "../schema.graphql";
import { ServerContext } from "../types";

@Resolver(PostCategory)
export default class PostCategoryResolver {
  @Query(() => [PostCategory])
  async categories(@Ctx() context: ServerContext) {
    return await context.db.postCategory.findMany();
  }
}
