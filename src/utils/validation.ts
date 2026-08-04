// Reusable validation utilities
import type { ZodError } from "zod";

// Frontend-friendly shape of a single failed field
export interface FieldError {
  field: string;
  message: string;
  code: string;
}

// Error carrying formatted field issues for the client
export class ValidationError extends Error {
  status = 400;
  errors: FieldError[];

  constructor(errors: FieldError[]) {
    super("Validation failed");
    this.name = "ValidationError";
    this.errors = errors;
  }
}

// Convert Zod issues into a flat, frontend-friendly format
export function formatZodErrors(error: ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    field: issue.path.length ? issue.path.join(".") : "root",
    message: issue.message,
    code: issue.code,
  }));
}
