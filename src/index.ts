// Entry point of the starter kit
import { app } from "@/app.js";
import { config } from "@/config/index.js";
import { logger } from "@/lib/logger.js";
import { connectRedis } from "@/lib/redis.js";

async function start(): Promise<void> {
  // Connect to Redis before serving requests
  await connectRedis();

  app.listen(config.port, () => {
    logger.info(
      `Listening on http://localhost:${config.port} (${config.nodeEnv})`,
    );
  });
}

start().catch((err) => {
  logger.error(err, "Failed to start server");
  process.exit(1);
});
