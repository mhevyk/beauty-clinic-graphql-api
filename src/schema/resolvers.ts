import { AuthResolver } from "./users/auth/auth.resolvers";
import { PostCategoryResolver } from "./blog/category/category.resolvers";
import { CommentResolver } from "./blog/comment/comment.resolvers";
import { ContactFormEntryResolver } from "./users/contact-form-entry/contact-form-entry.resolvers";
import { EmployeeResolver } from "./treatments/employee/employee.resolvers";
import { OrderResolver } from "./treatments/order/order.resolvers";
import { PostResolver } from "./blog/post/post.resolvers";
import { RecaptchaResolver } from "./users/recaptcha/recaptcha.resolvers";
import { UserRoleResolver } from "./users/role/role.resolvers";
import { TreatmentResolver } from "./treatments/treatment/treatment.resolvers";
import { UserResolver } from "./users/user/user.resolvers";
import { FileUploadResolver } from "./file-upload/file-upload.resolvers";
import { TreatmentSessionResolver } from "./treatments/treatment-session/treatment-session.resolvers";
import { LikeResolver } from "./blog/like/like.resolvers";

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
  TreatmentSessionResolver,
  FileUploadResolver,
  LikeResolver
] as const;
