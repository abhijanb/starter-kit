import type { RouteObject } from "react-router-dom";
import { NotFound } from "@/components/common/NotFound";
import { todoRoutes } from "@/features/todo/todo.routes";

export const routes: RouteObject[] = [
  ...todoRoutes,
  {
    path: "*",
    element: <NotFound />,
  },
];
