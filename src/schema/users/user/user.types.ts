import { Field, ID, ObjectType } from "type-graphql";
import { UserRole } from "../role/role.types";

@ObjectType()
export class User {
  @Field(() => ID)
  id: number;

  @Field()
  username: string;

  @Field()
  email: string;

  @Field(() => String)
  role: UserRole;
}
