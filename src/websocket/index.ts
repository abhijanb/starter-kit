// Realtime module entry point
import type { Server as HttpServer } from "node:http";
import { config } from "@/config/index.js";
import { RealtimeHub } from "@/websocket/hub.js";

// Shared hub instance; attach it to the HTTP server at startup
export const realtime = new RealtimeHub();

// Attach the hub to the running HTTP server and announce startup
export function initRealtime(server: HttpServer): void {
  realtime.attach(server, { corsOrigin: config.corsOrigins });
  realtime.broadcast("welcome", { message: "Server started" });
}
