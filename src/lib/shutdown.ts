// Reusable graceful shutdown manager
import type { Server } from "node:http";
import { logger } from "@/lib/logger.js";

export interface GracefulShutdownOptions {
  // HTTP server to close first (stops accepting new requests)
  server?: Server;
  // How long to wait for in-flight work before forcing exit
  timeoutMs?: number;
  // Signals to listen for; defaults to SIGINT + SIGTERM
  signals?: readonly string[];
}

export class GracefulShutdown {
  private server?: Server;
  private readonly timeoutMs: number;
  private readonly signals: readonly string[];
  // Outbound resources (Redis, DB, etc.) closed after the server
  private readonly resources: Array<() => Promise<void>> = [];
  // Prevent double-shutdown if a second signal arrives mid-drain
  private shuttingDown = false;

  constructor(options: GracefulShutdownOptions = {}) {
    this.server = options.server;
    this.timeoutMs = options.timeoutMs ?? 10_000;
    this.signals = options.signals ?? ["SIGINT", "SIGTERM"];
  }

  // Attach a resource whose connection should be closed before exiting
  addResource(close: () => Promise<void>): this {
    this.resources.push(close);
    return this;
  }

  // Set the HTTP server to close on shutdown (after any resources are closed)
  setServer(server: Server): this {
    this.server = server;
    return this;
  }

  // Start listening for termination signals
  register(): this {
    for (const signal of this.signals) {
      process.on(signal, () => {
        void this.shutdown(signal);
      });
    }
    return this;
  }

  // Run the full shutdown sequence; safe to call more than once
  async shutdown(signal: string): Promise<void> {
    if (this.shuttingDown) return;
    this.shuttingDown = true;

    logger.info(`Received ${signal}; shutting down gracefully`);

    // Safety net: if anything hangs, force exit rather than block forever
    const forceExit = setTimeout(() => {
      logger.error("Forced exit after shutdown timeout");
      process.exit(1);
    }, this.timeoutMs);
    forceExit.unref();

    try {
      // 1. Stop the HTTP server: reject new connections, drain in-flight ones
      if (this.server) {
        // Drop idle keep-alive sockets so close() doesn't hang on them
        this.server.closeIdleConnections();
        await new Promise<void>((resolve, reject) => {
          this.server!.close((err) => (err ? reject(err) : resolve()));
        });
      }

      // 2. Close outbound resources in registration order
      for (const close of this.resources) {
        await close();
      }

      logger.info("Shutdown complete");
      process.exit(0);
    } catch (err) {
      logger.error(err, "Error during shutdown");
      process.exit(1);
    }
  }
}

// Shared instance: import { gracefulShutdown } and configure at startup
export const gracefulShutdown = new GracefulShutdown();
