// Tests for the application routes
import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app.js";

describe("GET /health", () => {
  it("returns ok status", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true, data: { status: "ok" } });
  });
});

describe("POST /echo", () => {
  it("returns the echoed message", async () => {
    const res = await request(app).post("/echo").send({ message: "hi" });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true, data: { echoed: "hi" } });
  });

  it("rejects an invalid body with 400", async () => {
    const res = await request(app).post("/echo").send({ message: "" });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      success: false,
      error: {
        message: "Validation failed",
        details: [
          {
            field: "message",
            message: "Too small: expected string to have >=1 characters",
            code: "too_small",
          },
        ],
      },
    });
  });
});

describe("unknown routes", () => {
  it("returns a 404 for unmatched paths", async () => {
    const res = await request(app).get("/nope");

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      error: { message: "Not found" },
    });
  });
});
