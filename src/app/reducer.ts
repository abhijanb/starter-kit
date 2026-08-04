import { baseApi } from "./baseApi";
import { todoReducer } from "../features/todo/todo.slice";

export const reducer = {
    [baseApi.reducerPath]: baseApi.reducer,
    todo: todoReducer,
};