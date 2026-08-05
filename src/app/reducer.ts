import { baseApi } from "./baseApi";
import { todoReducer } from "../features/todo/todo.slice";
import { authReducer } from "../features/auth/auth.slice";

export const reducer = {
    [baseApi.reducerPath]: baseApi.reducer,
    todo: todoReducer,
    auth: authReducer,
};