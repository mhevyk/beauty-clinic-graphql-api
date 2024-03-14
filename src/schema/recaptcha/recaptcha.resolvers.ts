import { Args, Mutation, Resolver } from "type-graphql";
import { VerifyRecaptchaArgs } from "./recaptcha.types";
import { RecaptchaV2 } from "recaptcha-node";

const recaptchaV2 = new RecaptchaV2(process.env.RECATCHA_KEY!);

@Resolver()
export class RecaptchaResolver {
  @Mutation(() => Boolean)
  public async verifyRecapcha(@Args() args: VerifyRecaptchaArgs) {
    try {
      const { success } = await recaptchaV2.verify(args.recaptcha_token);
      return success;
    } catch {
      return false;
    }
  }
}
