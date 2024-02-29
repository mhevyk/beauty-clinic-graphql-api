declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly PORT: number;
      readonly JWT_SECRET: string;
      readonly DATABASE_URL: string;
    }
  }
}

export {};
