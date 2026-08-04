// Request body validation middleware using Zod
import createError from "http-errors";
import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";

// Validate the request body against a schema
export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(
        createError(400, "Invalid request body", {
          errors: result.error.issues,
        }),
      );
      return;
    }

    req.body = result.data;
    next();
  };
}
