export const deleteTodoEndpoint = {
  query: (id: string) => ({
    url: `/todos/${id}`,
    method: "DELETE",
  }),
  invalidatesTags: (_result: unknown, _error: unknown, id: string) => [
    { type: "Todo" as const, id },
  ],
};
