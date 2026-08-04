export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export type CreateTodoInput = Omit<Todo, "id" | "createdAt" | "completed">;
export type UpdateTodoInput = Partial<Pick<Todo, "title" | "completed">>;
