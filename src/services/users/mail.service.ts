import { Service } from "typedi";
import nodemailer, { TransportOptions, Transporter } from "nodemailer";

@Service()
export class MailService {
  private readonly transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: process.env.SMTP_PORT!,
      secure: true,
      auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASSWORD!,
      },
    } as TransportOptions);
  }

  async sendResetPasswordMail(email: string, link: string) {
    await this.transporter.sendMail({
      from: "Lily organic beautician",
      to: email,
      subject: `Reset password at beauty clinic "Lily organic beutician"`,
      html: `
        <div>
          <h1>Click the link to verify password change</h1>
          <a href="${link}">Reset password</a>
        </div>
      `,
    });
  }
}
