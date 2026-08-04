import type { RouteObject } from "react-router-dom";
import { NotFound } from "@/shared/components/NotFound";
import { todoRoutes } from "./features/todo";

export const routes: RouteObject[] = [
  ...todoRoutes,
  {
    path: "*",
    element: <NotFound />,
  },
];
