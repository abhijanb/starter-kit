// Centralized error handling middleware
import createError, { isHttpError } from "http-errors";
import { StatusCodes } from "http-status-codes";
import type { NextFunction, Request, Response } from "express";
import { logger } from "../logger.js";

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
  if (isHttpError(err)) {
    res.status(err.status).json({ error: err.message });
    return;
  }

  logger.error(err, "Unhandled error");
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    error: "Internal server error",
  });
}
