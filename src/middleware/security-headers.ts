// Security headers middleware
import helmet from "helmet";
import type { HelmetOptions } from "helmet";

// Build helmet options for security headers
export function helmetOptions(): HelmetOptions {
  return {};
}

// Set secure HTTP headers
export const securityHeaders = helmet(helmetOptions());
