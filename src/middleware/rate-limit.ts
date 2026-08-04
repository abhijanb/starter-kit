// Rate limiting middleware
import rateLimit from "express-rate-limit";
import { response } from "../lib/response.js";
import { config } from "../config/index.js";

// Limit repeated requests to public APIs
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: config.rateLimitMax, // max requests per window
  standardHeaders: true, // include RateLimit-* headers
  legacyHeaders: false, // disable X-RateLimit-* headers
  handler: (_req, res) => {
    response.fail(res, "Too many requests, please try again later.", 429);
  },
});

// Stricter limit for sensitive routes like auth
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    response.fail(res, "Too many requests, please try again later.", 429);
  },
});
