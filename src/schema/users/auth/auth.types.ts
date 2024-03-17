import { ArgsType, Field, ObjectType } from "type-graphql";
import { User } from "../user/user.types";
import { IsEmail, IsNotEmpty, Length, MinLength } from "class-validator";
import { ROLES } from "../../../constants";

@ObjectType()
export class AuthResponse {
  @Field()
  token: string;

  @Field()
  user: User;
}

@ArgsType()
export class SignUpArgs {
  @IsNotEmpty({ message: "Username cannot be empty" })
  @MinLength(3)
  @Field()
  username: string;

  @IsNotEmpty({ message: "Email cannot be empty" })
  @IsEmail()
  @Field()
  email: string;

  @IsNotEmpty({ message: "Password cannot be empty" })
  @Length(5, 255, {
    message: "Password length must be between 5 and 255 characters",
  })
  @Field()
  password: string;
}

@ArgsType()
export class SignInArgs {
  @IsNotEmpty()
  @MinLength(3)
  @Field()
  usernameOrEmail: string;

  @IsNotEmpty({ message: "Password cannot be empty" })
  @Length(5, 255, {
    message: "Password length must be between 5 and 255 characters",
  })
  @Field()
  password: string;
}
