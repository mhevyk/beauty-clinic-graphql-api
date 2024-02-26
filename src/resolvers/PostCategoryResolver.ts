import { Query, Resolver } from "type-graphql";
import { PostCategory } from "../schema.graphql";
import { categories } from "../data";

@Resolver(PostCategory)
export default class PostCategoryResolver {
  @Query(() => [PostCategory])
  categories(): PostCategory[] {
    return categories;
  }
}
