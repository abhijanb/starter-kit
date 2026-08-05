import type { Todo } from "../types/todo.types";

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type GetTodosParams = {
  page?: number;
  pageSize?: number;
};

export const getTodosEndpoint = {
  query: ({ page = 1, pageSize = 10 }: GetTodosParams) => ({
    url: "/todos",
    params: { page, pageSize },
  }),
  providesTags: (result: PaginatedResponse<Todo> | undefined) =>
    result
      ? [
          ...result.data.map(({ id }) => ({ type: "Todo" as const, id })),
          { type: "Todo" as const, id: "LIST" },
        ]
      : [{ type: "Todo" as const, id: "LIST" }],
};
