// Application setup, exported for testing
import express from "express";
import compression from "compression";
import { pinoHttp } from "pino-http";
import { logger } from "./lib/logger.js";
import { corsMiddleware } from "./middleware/cors.js";
import { securityHeaders } from "./middleware/security-headers.js";
import { response } from "./lib/response.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { apiLimiter } from "./middleware/rate-limit.js";
import { validate } from "./middleware/validate.js";
import { todoRouter } from "./modules/todo/todo.routes.js";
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

// Catch-all for unknown routes
app.use(notFoundHandler);

// Centralized error handling
app.use(errorHandler);

export { app };
