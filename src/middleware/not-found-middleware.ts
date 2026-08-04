// Handle unknown routes
import type { Request, Response } from "express";
import { response } from "../lib/response.js";

export function NotFoundMiddleware(_req: Request, res: Response): void {
  response.notFound(res);
}
