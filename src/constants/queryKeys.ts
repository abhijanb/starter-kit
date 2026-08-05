export const QUERY_KEYS = {
  USERS: ["users"] as const,
  USER: (id: string) => ["users", id] as const,
  PROFILE: ["profile"] as const,
} as const;
