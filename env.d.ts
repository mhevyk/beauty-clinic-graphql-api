declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly NODE_ENV: "development" | "production";
      readonly PORT: string;
      readonly CLIENT_URL: string;
      readonly DEVELOPMENT_CLIENT_URL: string;
      readonly DEVELOPMENT_PREVIEW_URL: string;
      readonly APOLLO_DEV_SERVER_URL: string;
      readonly RECAPTCHA_KEY: string;
      readonly BLOB_READ_WRITE_TOKEN: string;
      readonly POSTGRES_PRISMA_URL: string;
      readonly POSTGRES_URL_NON_POOLING: string;
      readonly SMTP_HOST: string;
      readonly SMTP_PORT: number;
      readonly SMTP_USER: string;
      readonly SMTP_PASSWORD: string;
      readonly JWT_ACCESS_SECRET: string;
      readonly JWT_ACCESS_EXPIRES_IN: string;
      readonly JWT_REFRESH_SECRET: string;
      readonly JWT_REFRESH_EXPIRES_IN: string;
      readonly AUTH_COOKIE_KEY: string;
      readonly FORGOT_PASSWORD_SECRET: string;
      readonly FORGOT_PASSWORD_EXPIRES_IN: string;
      readonly ADMIN_EMAIL: string;
      readonly ADMIN_USERNAME: string;
      readonly ADMIN_PASSWORD: string;
    }
  }
}

export {};
