// Central error handler (must have 4 args for Express to recognize it)
import type { NextFunction, Request, Response } from "express";
import { isHttpError, type HttpError } from "http-errors";
import { logger } from "../lib/logger.js";
import { response } from "../lib/response.js";
import { AppError } from "../utils/app-error.js";
import { ValidationError } from "../utils/validation.js";

export function ErrorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    response.fail(res, err.message, err.status, err.details);
    return;
  }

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
