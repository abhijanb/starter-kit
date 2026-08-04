// Custom error carrying an HTTP status and optional details for the client
import { StatusCodes } from "http-status-codes";

export class AppError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.details = details;
  }

  static badRequest(message = "Bad request", details?: unknown): AppError {
    return new AppError(StatusCodes.BAD_REQUEST, message, details);
  }

  static unauthorized(message = "Unauthorized"): AppError {
    return new AppError(StatusCodes.UNAUTHORIZED, message);
  }

  static forbidden(message = "Forbidden"): AppError {
    return new AppError(StatusCodes.FORBIDDEN, message);
  }

  static notFound(message = "Not found"): AppError {
    return new AppError(StatusCodes.NOT_FOUND, message);
  }

  static internal(message = "Internal server error"): AppError {
    return new AppError(StatusCodes.INTERNAL_SERVER_ERROR, message);
  }
}
