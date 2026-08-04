// Application setup, exported for testing
import express from "express";
import { pinoHttp } from "pino-http";
import { logger } from "./logger.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";

const app = express();

// Log incoming HTTP requests
app.use(pinoHttp({ logger }));

// Parse JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Catch-all for unknown routes
app.use(notFoundHandler);

// Centralized error handling
app.use(errorHandler);

export { app };
