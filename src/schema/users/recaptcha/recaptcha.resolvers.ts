import { Args, Mutation, Resolver } from "type-graphql";
import { VerifyRecaptchaArgs } from "./recaptcha.types";
import { Inject, Service } from "typedi";
import { RecaptchaService } from "../../../services/users/recaptcha.service";

@Service()
@Resolver()
export class RecaptchaResolver {
  constructor(@Inject() private readonly recaptchaService: RecaptchaService) {}

  @Mutation(() => Boolean)
  public async verifyRecaptcha(@Args() args: VerifyRecaptchaArgs) {
    return this.recaptchaService.verify(args.recaptchaToken);
  }
}
