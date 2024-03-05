import { ArgsType, Field, ID, ObjectType } from "type-graphql";
import { IsEmail, IsNotEmpty } from "class-validator";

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
  name: string;

  @IsNotEmpty()
  @IsEmail()
  @Field()
  email: string;

  @IsNotEmpty()
  @Field()
  message: string;
}
