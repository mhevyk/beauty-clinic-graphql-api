import { Field, ID, InputType, ObjectType } from "type-graphql";
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from "class-validator";
import { User } from "../users/user/user.types";

@InputType()
export class CreateContactFormEntryInput {
  @IsString()
  @IsNotEmpty()
  @Length(3, 100)
  @Field()
  name: string;

  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @Field()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @Field()
  message: string;
}

@ObjectType()
export class ContactFormEntry {
  @Field(() => ID)
  id: string;

  @Field(() => User)
  user: User;

  @Field()
  message: string;
}
