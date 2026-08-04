import { lazy } from "react";
import type { RouteObject } from "react-router-dom";

const TodoPage = lazy(() => import("./pages/todo.page"));

export const todoRoutes: RouteObject[] = [
  {
    path: "/",
    element: <TodoPage />,
  },
];
