export const TODO_QUERY_KEYS = {
  LIST: ["todos"] as const,
  DETAIL: (id: string) => ["todos", id] as const,
} as const;
