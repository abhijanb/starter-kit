// Entry point of the starter kit
import { app } from "./app.js";
import { config } from "./config/index.js";
import { logger } from "./lib/logger.js";

app.listen(config.port, () => {
  logger.info(
    `Listening on http://localhost:${config.port} (${config.nodeEnv})`,
  );
});
