// CORS middleware
import cors from "cors";
import type { CorsOptions } from "cors";
import { config } from "../config/index.js";

// Build CORS options from the allowed origins list
export function corsOptions(): CorsOptions {
  const { corsOrigins } = config;

  return {
    origin: corsOrigins.includes("*")
      ? true
      : (origin, callback) => {
          if (!origin || corsOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error("Not allowed by CORS"));
          }
        },
  };
}

// Allow cross-origin requests
export const corsMiddleware = cors(corsOptions());
