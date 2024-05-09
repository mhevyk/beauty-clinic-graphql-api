import { Field, ID, ObjectType } from "type-graphql";
import { UserRole } from "@prisma/client";

@ObjectType()
export class User {
  @Field(() => ID)
  id: number;

  @Field()
  username: string;

  @Field({ nullable: true })
  phoneNumber?: string;

  @Field()
  email: string;

  @Field(() => String)
  role: UserRole;
}
