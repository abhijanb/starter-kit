import { baseApi } from "@/store/baseApi";
import { getTodosEndpoint, type PaginatedResponse, type GetTodosParams } from "./getTodo.api";
import { addTodoEndpoint } from "./addTodo.api";
import { updateTodoEndpoint } from "./updateTodo.api";
import { deleteTodoEndpoint } from "./deleteTodo.api";
import type { CreateTodoInput, Todo, UpdateTodoInput } from "../types/todo.types";

export type { PaginatedResponse, GetTodosParams };

export const todoApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
getTodos: builder.query<PaginatedResponse<Todo>, GetTodosParams>(getTodosEndpoint),
addTodo: builder.mutation<Todo, CreateTodoInput>(addTodoEndpoint),
updateTodo: builder.mutation<Todo, { id: string } & UpdateTodoInput>(updateTodoEndpoint),
deleteTodo: builder.mutation<void, string>(deleteTodoEndpoint),
  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todoApi;
