export const TODO_ROUTES = {
  LIST: "/",
  CREATE: "/create",
  EDIT: (id: string) => `/edit/${id}`,
  DETAIL: (id: string) => `/${id}`,
} as const;
