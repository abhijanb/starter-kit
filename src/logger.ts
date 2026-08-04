// Shared application logger
import { pino } from "pino";
import { config } from "./config.js";

// Pretty-print logs in development, structured JSON otherwise
const logger = pino({
  level: config.nodeEnv === "development" ? "debug" : "info",
  transport:
    config.nodeEnv === "development"
      ? { target: "pino-pretty", options: { colorize: true } }
      : undefined,
});

export { logger };
