// Tests for the todo module
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";
import { app } from "../src/app.js";
import { todoService } from "../src/modules/todo/todo.service.js";

beforeAll(() => {
  // Start from a clean in-memory store
  todoService.reset();
});

describe("todo CRUD", () => {
  it("creates, reads, updates, and deletes a todo", async () => {
    // Create
    const createRes = await request(app)
      .post("/api/todos")
      .send({ title: "Learn Express" });
    expect(createRes.status).toBe(201);
    expect(createRes.body).toEqual({
      success: true,
      data: {
        id: "1",
        title: "Learn Express",
        completed: false,
        createdAt: expect.any(String),
      },
    });

    // List
    const listRes = await request(app).get("/api/todos");
    expect(listRes.status).toBe(200);
    expect(listRes.body.data).toHaveLength(1);

    // Update
    const updateRes = await request(app)
      .patch("/api/todos/1")
      .send({ completed: true });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.completed).toBe(true);

    // Delete
    const deleteRes = await request(app).delete("/api/todos/1");
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body).toEqual({ success: true, data: { id: "1" } });

    // Gone
    const getRes = await request(app).get("/api/todos/1");
    expect(getRes.status).toBe(404);
    expect(getRes.body).toEqual({
      success: false,
      error: { message: "Todo not found" },
    });
  });

  it("rejects an invalid todo with 400", async () => {
    const res = await request(app).post("/api/todos").send({ title: "" });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.details[0].field).toBe("title");
  });
});
