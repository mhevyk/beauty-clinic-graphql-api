import { GraphQLError } from "graphql";
import APIError from "../errors/APIError";
import { ArgumentValidationError } from "type-graphql";
import { ValidationError } from "class-validator";

function extractValidationConstraintMessages(
  validationErrors: ValidationError[]
) {
  return validationErrors.reduce<string[]>((result, validationError) => {
    const constraints = validationError.constraints;

    if (constraints) {
      const constraintMessages = Object.values(constraints);
      return result.concat(constraintMessages);
    }

    return result;
  }, []);
}

type ErrorResponse = {
  message: string;
  code: string;
  errors?: string[];
};

export function formatError(error: GraphQLError): ErrorResponse {
  const originalError = error.originalError;

  if (process.env.NODE_ENV === "development") {
    console.log("[GRAPHQL_ERROR]", originalError);
  }

  if (originalError instanceof APIError) {
    return {
      message: originalError.message,
      code: originalError.code,
    };
  }

  if (originalError instanceof ArgumentValidationError) {
    return {
      message: originalError.message,
      code: "VALIDATION_ERROR",
      errors: extractValidationConstraintMessages(
        originalError.validationErrors
      ),
    };
  }

  return {
    message: error.message,
    code: error.extensions?.code ?? "INTERNAL_SERVER_ERROR",
  };
}
