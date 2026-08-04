// Zod schemas for the todo module
import { z } from "zod";

// Schema for creating a todo
export const createTodoSchema = z.object({
  title: z.string().min(1).max(200),
});

// Schema for updating a todo
export const updateTodoSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  completed: z.boolean().optional(),
});

export type CreateTodo = z.infer<typeof createTodoSchema>;
export type UpdateTodo = z.infer<typeof updateTodoSchema>;
