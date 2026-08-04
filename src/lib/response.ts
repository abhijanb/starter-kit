// Consistent response shapes sent to the frontend
import { StatusCodes } from "http-status-codes";
import type { Response } from "express";

export class ApiResponse {
  // Success: 200
  ok<T>(res: Response, data: T, status = StatusCodes.OK): Response {
    return res.status(status).json({ success: true, data });
  }

  // Success alias
  success<T>(res: Response, data: T): Response {
    return this.ok(res, data);
  }

  // Created: 201
  created<T>(res: Response, data: T): Response {
    return this.ok(res, data, StatusCodes.CREATED);
  }

  // Generic failure with a custom status
  fail(
    res: Response,
    message: string,
    status = StatusCodes.INTERNAL_SERVER_ERROR,
    details?: unknown,
  ): Response {
    return this.sendError(res, message, status, details);
  }

  // Server error: 500
  error(
    res: Response,
    message = "Internal server error",
    details?: unknown,
  ): Response {
    return this.sendError(
      res,
      message,
      StatusCodes.INTERNAL_SERVER_ERROR,
      details,
    );
  }

  // Bad request: 400
  badRequest(
    res: Response,
    message = "Bad request",
    details?: unknown,
  ): Response {
    return this.sendError(res, message, StatusCodes.BAD_REQUEST, details);
  }

  // Unauthorized: 401
  unauthorized(res: Response, message = "Unauthorized"): Response {
    return this.sendError(res, message, StatusCodes.UNAUTHORIZED);
  }

  // Forbidden: 403
  forbidden(res: Response, message = "Forbidden"): Response {
    return this.sendError(res, message, StatusCodes.FORBIDDEN);
  }

  // Not found: 404
  notFound(res: Response, message = "Not found"): Response {
    return this.sendError(res, message, StatusCodes.NOT_FOUND);
  }

  private sendError(
    res: Response,
    message: string,
    status: number,
    details?: unknown,
  ): Response {
    const error: Record<string, unknown> = { message };

    if (details) {
      error.details = details;
    }

    return res.status(status).json({ success: false, error });
  }
}

// Shared instance so routes can do: response.ok(...) / response.fail(...)
export const response = new ApiResponse();
