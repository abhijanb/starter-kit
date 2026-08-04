// Entry point of the starter kit
import { app } from "./app.js";
import { config } from "./config.js";
import { logger } from "./logger.js";

app.listen(config.port, () => {
  logger.info(
    `Listening on http://localhost:${config.port} (${config.nodeEnv})`,
  );
});
