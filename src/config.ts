// Environment variables imported from the .env file
try {
  process.loadEnvFile();
} catch {
  // No .env file present; rely on the process environment
}

// Typed access to environment variables with sensible defaults
export const config = {
  // Port the server listens on
  port: Number(process.env.PORT ?? 3000),
  // Current runtime environment
  nodeEnv: process.env.NODE_ENV ?? "development",
};
