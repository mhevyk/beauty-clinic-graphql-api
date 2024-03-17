import { ArgsType, Field, ID, ObjectType } from "type-graphql";
import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";

@ObjectType()
export class ContactFormEntry {
  @Field(() => ID) id: string;
  @Field() name: string;
  @Field() email: string;
  @Field() message: string;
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
