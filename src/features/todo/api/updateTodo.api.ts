import type {  UpdateTodoInput } from "../types/todo.types";

export const updateTodoEndpoint = {
  query: ({ id, ...patch }: { id: string } & UpdateTodoInput) => ({
    url: `/todos/${id}`,
    method: "PATCH",
    body: patch,
  }),
  invalidatesTags: (_result: unknown, _error: unknown, { id }: { id: string }) => [
    { type: "Todo" as const, id },
  ],
};
