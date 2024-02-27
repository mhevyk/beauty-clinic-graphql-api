import { Query, Resolver } from "type-graphql";
import { PostCategory } from "../schema.graphql";
import prisma from "../database";

@Resolver(PostCategory)
export default class PostCategoryResolver {
  @Query(() => [PostCategory])
  async categories() {
    return await prisma.postCategory.findMany();
  }
}
