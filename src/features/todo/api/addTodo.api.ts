import type { CreateTodoInput } from "../types/todo.types";

export const addTodoEndpoint = {
  query: (body: CreateTodoInput) => ({
    url: "/todos",
    method: "POST",
    body,
  }),
  invalidatesTags: [{ type: "Todo" as const, id: "LIST" }],
};
