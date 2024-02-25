import { Query, Resolver } from "type-graphql";
import { Post, PostCategory } from "./types";
import { categories, mockPosts } from "./data";

@Resolver()
export default class EventResolver {
  @Query(() => [Post])
  posts(): Post[] {
    return mockPosts;
  }

  @Query(() => [PostCategory])
  categories(): PostCategory[] {
    return categories;
  }
}
