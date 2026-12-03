export class ApiError extends Error {
  readonly status: number;

  constructor(
    status: number,
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    if (!Number.isInteger(status) || status < 400 || status > 599) {
      throw new RangeError("API error status must be an HTTP error status (400-599)");
    }
    this.name = "ApiError";
    this.status = status;
  }
}
