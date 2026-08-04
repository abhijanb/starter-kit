// Application setup, exported for testing
import express from "express";
import compression from "compression";
import { pinoHttp } from "pino-http";
import { logger } from "@/lib/logger.js";
import { corsMiddleware } from "@/middleware/cors.js";
import { securityHeaders } from "@/middleware/security-headers.js";
import { response } from "@/lib/response.js";
import { ErrorMiddleware } from "@/middleware/error-middleware.js";
import { NotFoundMiddleware } from "@/middleware/not-found-middleware.js";
import { apiLimiter } from "@/middleware/rate-limit.js";
import { validate } from "@/middleware/validate.js";
import { todoRouter } from "@/modules/todo/todo.routes.js";
import { asyncHandler } from "@/utils/async-handler.js";
import { AppError } from "@/utils/app-error.js";
import { z } from "zod";

const app = express();

// Enable CORS
app.use(corsMiddleware);

// Compress HTTP responses
app.use(compression());

// Set secure HTTP headers
app.use(securityHeaders);

// Log incoming HTTP requests
app.use(pinoHttp({ logger }));

// Parse JSON request bodies
app.use(express.json());

// Limit repeated requests across the API
app.use("/api", apiLimiter);

// Health check endpoint
app.get("/health", (_req, res) => {
  response.ok(res, { status: "ok" });
});

// Example endpoint with Zod-validated request body
app.post(
  "/echo",
  validate(z.object({ message: z.string().min(1).max(280) })),
  (req, res) => {
    response.ok(res, { echoed: req.body.message });
  },
);

// Todo module routes
app.use("/api/todos", todoRouter);

// Example async route with error propagation via asyncHandler
app.get(
  "/async-example",
  asyncHandler(async (_req, _res) => {
    throw AppError.forbidden("Async error propagated to ErrorMiddleware");
  }),
);

// Catch-all for unknown routes
app.use(NotFoundMiddleware);

// Centralized error handling
app.use(ErrorMiddleware);

export { app };
