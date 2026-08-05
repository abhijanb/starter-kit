export {
  todoApi,
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} from "./todo.api";

export type { PaginatedResponse, GetTodosParams } from "./todo.api";
export { getTodosEndpoint } from "./getTodo.api";
export { addTodoEndpoint } from "./addTodo.api";
export { updateTodoEndpoint } from "./updateTodo.api";
export { deleteTodoEndpoint } from "./deleteTodo.api";
