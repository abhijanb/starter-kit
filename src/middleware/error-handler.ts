// Centralized error handling middleware
import createError, { isHttpError, type HttpError } from "http-errors";
import { StatusCodes } from "http-status-codes";
import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { response } from "../lib/response.js";
import { ValidationError } from "../utils/validation.js";

export { createError };

// Handle unknown routes
export function notFoundHandler(_req: Request, res: Response): void {
  response.notFound(res);
}

// Central error handler (must have 4 args for Express to recognize it)
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ValidationError) {
    response.badRequest(res, err.message, err.errors);
    return;
  }

  if (isHttpError(err)) {
    const details = (err as HttpError & { errors?: unknown }).errors;
    response.fail(res, err.message, err.status, details);
    return;
  }

  logger.error(err, "Unhandled error");
  response.error(res);
}
