import { IsNotEmpty } from "class-validator";
import { ArgsType, Field } from "type-graphql";

@ArgsType()
export class VerifyRecaptchaArgs {
  @IsNotEmpty()
  @Field()
  recaptcha_token: string;
}
