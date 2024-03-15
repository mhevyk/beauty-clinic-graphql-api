import { Field, ID, ObjectType } from "type-graphql";

@ObjectType()
export class UserRole {
  @Field(() => ID) id: string;
  @Field() name: string;
}
