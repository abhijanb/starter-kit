// Request body validation middleware using Zod
import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";
import { ValidationError, formatZodErrors } from "../utils/validation.js";

// Validate the request body against a schema
export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(new ValidationError(formatZodErrors(result.error)));
      return;
    }

    req.body = result.data;
    next();
  };
}
