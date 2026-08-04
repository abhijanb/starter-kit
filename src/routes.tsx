import type { RouteObject } from "react-router-dom";
import { todoRoutes } from "@/features/todo/routes";
import { NotFound } from "@/components/NotFound";

export const routes: RouteObject[] = [
  ...todoRoutes,
  {
    path: "*",
    element: <NotFound />,
  },
];
