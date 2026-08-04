import type { ZodSchema } from "zod";

type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: Record<string, string> };

export const validate = <T>(
  schema: ZodSchema<T>,
  fields: unknown
): ValidationResult<T> => {
  const result = schema.safeParse(fields);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    errors[path || "_form"] = issue.message;
  });

  return { success: false, errors };
};
