// Entry point of the starter kit
import express from "express";
import { pinoHttp } from "pino-http";
import { config } from "./config.js";
import { logger } from "./logger.js";

const app = express();

// Log incoming HTTP requests
app.use(pinoHttp({ logger }));

// Parse JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(config.port, () => {
  logger.info(
    `Listening on http://localhost:${config.port} (${config.nodeEnv})`,
  );
});
