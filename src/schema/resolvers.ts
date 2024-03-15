import { AuthResolver } from "./auth/auth.resolvers";
import { PostCategoryResolver } from "./category/category.resolvers";
import { CommentResolver } from "./comment/comment.resolvers";
import { ContactFormEntryResolver } from "./contact-form-entry/contact-form-entry.resolvers";
import { EmployeeResolver } from "./employee/employee.resolvers";
import { OrderResolver } from "./order/order.resolvers";
import { PostResolver } from "./post/post.resolvers";
import { RecaptchaResolver } from "./recaptcha/recaptcha.resolvers";
import { UserRoleResolver } from "./role/role.resolvers";
import { TreatmentResolver } from "./treatment/treatment.resolvers";
import { UserResolver } from "./user/user.resolvers";

export default [
  PostCategoryResolver,
  PostResolver,
  UserResolver,
  UserRoleResolver,
  CommentResolver,
  AuthResolver,
  ContactFormEntryResolver,
  RecaptchaResolver,
  OrderResolver,
  EmployeeResolver,
  TreatmentResolver,
] as const;
