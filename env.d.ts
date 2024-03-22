declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly NODE_ENV: "development" | "production";
      readonly PORT: string;
      readonly JWT_SECRET: string;
      readonly POSTGRES_PRISMA_URL: string;
      readonly POSTGRES_URL_NON_POOLING: string;
      readonly ADMIN_EMAIL: string;
      readonly ADMIN_USERNAME: string;
      readonly ADMIN_PASSWORD: string;
      readonly RECAPTCHA_KEY: string;
      readonly BLOB_READ_WRITE_TOKEN: string;
    }
  }
}

export {};
