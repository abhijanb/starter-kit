// HTTP routes for the todo module
import { Router } from "express";
import { response } from "../../lib/response.js";
import { validate } from "../../middleware/validate.js";
import { todoService } from "./todo.service.js";
import { documentsUpload, mapDocuments } from "../../lib/upload.js";
import { createTodoSchema, updateTodoSchema } from "./todo.schema.js";

// Express 5 route params can be a string or string[]; normalize to string
const id = (value: string | string[]): string =>
  Array.isArray(value) ? value[0] : value;

export const todoRouter = Router();

// List all todos
todoRouter.get("/", (_req, res) => {
  response.ok(res, todoService.list());
});

// Get a single todo
todoRouter.get("/:id", (req, res) => {
  response.ok(res, todoService.get(id(req.params.id)));
});

// Create a todo
todoRouter.post("/", validate(createTodoSchema), (req, res) => {
  response.created(res, todoService.create(req.body));
});

// Upload documents for a todo (multipart/form-data)
todoRouter.post("/:id/documents", documentsUpload, (req, res) => {
  const files = (req as typeof req & { files?: Express.Multer.File[] }).files;
  const documents = mapDocuments(files);
  response.ok(res, { documents });
});

// Update a todo
todoRouter.patch("/:id", validate(updateTodoSchema), (req, res) => {
  response.ok(res, todoService.update(id(req.params.id), req.body));
});

// Delete a todo
todoRouter.delete("/:id", (req, res) => {
  todoService.remove(id(req.params.id));
  response.ok(res, { id: id(req.params.id) });
});
