import { PostCategoryResolver } from "./category/category.resolvers";
import { PostResolver } from "./post/post.resolvers";
import { UserRoleResolver } from "./role/role.resolvers";
import { UserResolver } from "./user/user.resolvers";

export default [
  PostCategoryResolver,
  PostResolver,
  UserResolver,
  UserRoleResolver,
] as const;
