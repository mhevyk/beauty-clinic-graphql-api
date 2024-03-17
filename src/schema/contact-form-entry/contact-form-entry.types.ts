import { ArgsType, Field, ID, ObjectType } from "type-graphql";
import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";
import { User } from "../users/user/user.types";

@ObjectType()
export class ContactFormEntry {
  @Field(() => ID)
  id: string;

  @Field(() => User)
  user: User;

  @Field()
  message: string;
}

@ArgsType()
export class CreateContactFormEntryArgs {
  @IsNotEmpty()
  @Field()
  @MaxLength(100)
  name: string;

  @IsNotEmpty()
  @IsEmail()
  @Field()
  email: string;

  @IsNotEmpty()
  @MinLength(10)
  @Field()
  message: string;
}
