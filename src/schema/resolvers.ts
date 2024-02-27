import { PostCategoryResolver } from "./category/category.resolvers";
import { PostResolver } from "./post/post.resolvers";

export default [PostCategoryResolver, PostResolver] as const;
