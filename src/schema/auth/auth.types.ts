import { ArgsType, Field, ObjectType } from "type-graphql";
import { User } from "../user/user.types";
import { IsNotEmpty, Length, MinLength } from "class-validator";

@ObjectType()
export class AuthResponse {
  @Field()
  token: string;

  @Field()
  user: User;
}

@ArgsType()
export class AuthPayload {
  @IsNotEmpty({ message: "Username cannot be empty" })
  @MinLength(3, { message: "Username should be at least 3 characters long" })
  @Field()
  username: string;

  @IsNotEmpty({ message: "Password cannot be empty" })
  @Length(5, 255, {
    message: "Password length must be between 5 and 255 characters",
  })
  @Field()
  password: string;
}
