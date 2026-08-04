// Environment variables imported from the .env file
try {
  process.loadEnvFile();
} catch {
  // No .env file present; rely on the process environment
}

// Typed access to environment variables with sensible defaults
export const env = {
  // Port the server listens on
  port: Number(process.env.PORT ?? 3000),
  // Current runtime environment
  nodeEnv: process.env.NODE_ENV ?? "development",
  // Redis connection URL
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  // Max requests per rate-limit window
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX ?? 100),
  // Comma-separated list of allowed CORS origins ("*" allows all)
  corsOrigins: (process.env.CORS_ORIGINS ?? "*")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};
