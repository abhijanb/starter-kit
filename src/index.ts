// Entry point of the starter kit
import express from "express";
import { config } from "./config.js";

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(config.port, () => {
  console.log(
    `Listening on http://localhost:${config.port} (${config.nodeEnv})`,
  );
});
