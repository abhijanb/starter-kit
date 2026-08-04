// Centralized error handling middleware
import createError, { isHttpError, type HttpError } from "http-errors";
import { StatusCodes } from "http-status-codes";
import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { ValidationError } from "../utils/validation.js";

export { createError };

// Handle unknown routes
export function notFoundHandler(_req: Request, res: Response): void {
  res.status(StatusCodes.NOT_FOUND).json({ error: "Not found" });
}

// Central error handler (must have 4 args for Express to recognize it)
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ValidationError) {
    res.status(err.status).json({
      error: err.message,
      details: err.errors,
    });
    return;
  }

  if (isHttpError(err)) {
    const body: Record<string, unknown> = { error: err.message };

    // Attach validation details when present
    const details = (err as HttpError & { errors?: unknown }).errors;
    if (err.expose && details) {
      body.details = details;
    }

    res.status(err.status).json(body);
    return;
  }

  logger.error(err, "Unhandled error");
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    error: "Internal server error",
  });
}
