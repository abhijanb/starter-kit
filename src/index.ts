// Entry point of the starter kit
import { app } from "@/app.js";
import { config } from "@/config/index.js";
import { logger } from "@/lib/logger.js";
import { connectRedis, closeRedis } from "@/lib/redis.js";
import { gracefulShutdown } from "@/lib/shutdown.js";

async function start(): Promise<void> {
  // Connect to Redis before serving requests
  await connectRedis();

  // Start the HTTP server
  const server = app.listen(config.port, () => {
    logger.info(
      `Listening on http://localhost:${config.port} (${config.nodeEnv})`,
    );
  });

  // Register what to close on shutdown: server first, then resources
  gracefulShutdown.setServer(server).addResource(closeRedis).register();
}

start().catch((err) => {
  logger.error(err, "Failed to start server");
  process.exit(1);
});
