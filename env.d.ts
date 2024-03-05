declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly PORT: string;
      readonly JWT_SECRET: string;
      readonly DATABASE_URL: string;
      readonly ADMIN_EMAIL: string;
      readonly ADMIN_USERNAME: string;
      readonly ADMIN_PASSWORD: string;
    }
  }
}

export {};
