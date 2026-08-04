// In-memory todo store and business logic
import { AppError } from "../../utils/app-error.js";
import type { CreateTodo, UpdateTodo } from "./todo.schema.js";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

let todos: Todo[] = [];
let nextId = 1;

export const todoService = {
  // Reset the in-memory store (used by tests)
  reset(): void {
    todos = [];
    nextId = 1;
  },

  list(): Todo[] {
    return [...todos];
  },

  get(id: string): Todo {
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
      throw AppError.notFound("Todo not found");
    }
    return todo;
  },

  create(input: CreateTodo): Todo {
    const todo: Todo = {
      id: String(nextId++),
      title: input.title,
      completed: false,
      createdAt: new Date(),
    };
    todos.push(todo);
    return todo;
  },

  update(id: string, input: UpdateTodo): Todo {
    const todo = this.get(id);
    if (input.title !== undefined) todo.title = input.title;
    if (input.completed !== undefined) todo.completed = input.completed;
    return todo;
  },

  remove(id: string): void {
    this.get(id);
    todos = todos.filter((t) => t.id !== id);
  },
};
