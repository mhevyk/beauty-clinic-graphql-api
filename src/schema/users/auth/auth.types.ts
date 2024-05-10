import { Field, InputType, ObjectType } from "type-graphql";
import { User } from "../user/user.types";
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  Length,
  Matches,
  MinLength,
} from "class-validator";
import { PHONE_NUMBER_PATTERN } from "../../../constants";

@ObjectType()
export class AuthResponse {
  @Field()
  token: string;

  @Field()
  user: User;
}

@InputType()
class PasswordInput {
  @IsNotEmpty({ message: "Password cannot be empty" })
  @Length(5, 255, {
    message: "Password length must be between 5 and 255 characters",
  })
  @Field()
  password: string;
}

@InputType()
export class SignUpInput extends PasswordInput {
  @IsNotEmpty({ message: "Username cannot be empty" })
  @MinLength(3)
  @Field()
  username: string;

  @IsNotEmpty({ message: "Email cannot be empty" })
  @IsEmail()
  @Field()
  email: string;

  @IsOptional()
  @Matches(PHONE_NUMBER_PATTERN, {
    message: "Phone number must match pattern (xxx) xxx-xxxx",
  })
  @Field({ nullable: true })
  phoneNumber?: string;
}

@InputType()
export class SignInInput extends PasswordInput {
  @IsNotEmpty()
  @MinLength(3)
  @Field()
  usernameOrEmail: string;
}

@InputType()
export class ChangePasswordInput extends PasswordInput {
  @Field()
  token: string;
}
