import { GraphQLError } from "graphql";

export default class APIError extends GraphQLError {
  readonly code: string;

  private constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }

  public static NotFound(message: string) {
    return new APIError(message, "NOT_FOUND");
  }

  public static BadRequest(message: string) {
    return new APIError(message, "BAD_REQUEST");
  }
}
