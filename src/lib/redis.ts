// Redis client
import { createClient, type RedisClientType } from "redis";
import { config } from "@/config/index.js";
import { logger } from "@/lib/logger.js";

// Shared Redis client instance
export const redis: RedisClientType = createClient({
  url: config.redisUrl,
  socket: {
    // Fail fast instead of retrying forever
    reconnectStrategy: false,
  },
});

// Attach a health status when connected
export const redisHealthy = () => redis.isOpen;

// Connect and log status; warn (don't crash) if Redis is unavailable
export async function connectRedis(): Promise<void> {
  redis.on("error", (err) => logger.error(err, "Redis error"));

  try {
    await redis.connect();
    logger.info(`Connected to Redis at ${config.redisUrl}`);
  } catch (err) {
    logger.warn(err, "Could not connect to Redis; continuing without it");
  }
}

// Disconnect cleanly during shutdown (no-op if never connected)
export async function closeRedis(): Promise<void> {
  if (redis.isOpen) {
    await redis.quit();
    logger.info("Redis connection closed");
  }
}
