// Application setup, exported for testing
import express from "express";
import { pinoHttp } from "pino-http";
import { logger } from "./lib/logger.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { validate } from "./middleware/validate.js";
import { z } from "zod";

const app = express();

// Log incoming HTTP requests
app.use(pinoHttp({ logger }));

// Parse JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Example endpoint with Zod-validated request body
app.post(
  "/echo",
  validate(z.object({ message: z.string().min(1).max(280) })),
  (req, res) => {
    res.json({ echoed: req.body.message });
  },
);

// Catch-all for unknown routes
app.use(notFoundHandler);

// Centralized error handling
app.use(errorHandler);

export { app };
