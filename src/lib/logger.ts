// Shared application logger
import { pino } from "pino";

const isDevelopment = process.env.NODE_ENV === "development";

// Pretty-print logs in development, structured JSON otherwise
const logger = pino({
  level: isDevelopment ? "debug" : "info",
  transport: isDevelopment
    ? { target: "pino-pretty", options: { colorize: true } }
    : undefined,
});

export { logger };
