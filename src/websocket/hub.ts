// Reusable realtime hub built on socket.io
import type { Server as HttpServer } from "node:http";
import { Server, type Socket } from "socket.io";
import { logger } from "@/lib/logger.js";

export interface RealtimeMessage {
  type: string;
  data?: unknown;
}

export interface RealtimeHubOptions {
  // URL path clients connect to; default "/realtime"
  path?: string;
  // Enable CORS for socket.io (required for browser clients)
  corsOrigin?: string | string[];
}

export class RealtimeHub {
  private io?: Server;

  // Attach the hub to an HTTP server; can be called once at startup
  attach(server: HttpServer, options: RealtimeHubOptions = {}): void {
    this.io = new Server(server, {
      path: options.path ?? "/realtime",
      cors: {
        origin: options.corsOrigin ?? "*",
      },
    });

    this.io.on("connection", (socket) => this.handleConnection(socket));

    logger.info("Realtime hub ready");
  }

  // Emit an event to a single client
  sendTo(clientId: string, event: string, payload?: unknown): boolean {
    if (!this.io) return false;
    const socket = this.io.sockets.sockets.get(clientId);
    if (!socket) return false;

    socket.emit(event, payload);
    return true;
  }

  // Emit an event to every connected client
  broadcast(event: string, payload?: unknown): void {
    this.io?.emit(event, payload);
  }

  // Number of active connections
  get clientCount(): number {
    return this.io?.engine.clientsCount ?? 0;
  }

  // Close every connection and shut down the socket.io server
  close(): void {
    if (!this.io) return;

    this.io.close(() => {
      logger.info("Realtime hub closed");
    });
  }

  private handleConnection(socket: Socket): void {
    logger.info(`Client connected: ${socket.id} (${this.clientCount} open)`);

    socket.on("message", (payload: unknown) => {
      logger.info(
        { clientId: socket.id, payload },
        "Realtime message received",
      );
      // Echo back to the sender by default; override via onMessage
      socket.emit("echo", payload);
    });

    socket.on("disconnect", (reason) => {
      logger.info(
        `Client disconnected: ${socket.id} (${this.clientCount} open, reason: ${reason})`,
      );
    });

    socket.on("error", (err) => {
      logger.error(err, "Realtime client error");
    });
  }
}
