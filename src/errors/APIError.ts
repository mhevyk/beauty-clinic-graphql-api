export default class APIError extends Error {
  private constructor(message: string) {
    super(message);
  }

  public static NotFound(message: string) {
    return new APIError(message);
  }

  public static BadRequest(message: string) {
    return new APIError(message);
  }
}
