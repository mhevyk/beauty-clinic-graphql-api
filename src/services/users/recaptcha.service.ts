import { RecaptchaV2 } from "recaptcha-node";
import { Service } from "typedi";

const recaptchaV2 = new RecaptchaV2(process.env.RECAPTCHA_KEY!);

@Service()
export class RecaptchaService {
  public async verify(token: string) {
    try {
      const { success } = await recaptchaV2.verify(token);
      return success;
    } catch {
      return false;
    }
  }
}
