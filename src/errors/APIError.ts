export default class APIError extends Error {
  private constructor(message: string) {
    super(message);
  }

  public static NotFound(message: string) {
    return new APIError(message);
  }
}
