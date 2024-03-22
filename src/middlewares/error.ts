import { ArgumentValidationError, MiddlewareFn } from "type-graphql";
import APIError from "../errors/APIError";

const ErrorMiddleware: MiddlewareFn = async (_, next) => {
  try {
    return await next();
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.log("[DATABASE_ERROR]", error);
    }

    if (error instanceof APIError || error instanceof ArgumentValidationError) {
      throw error;
    }

    throw new Error(
      "Internal server error! Please contact developers to resolve this issue!"
    );
  }
};

export default ErrorMiddleware;
