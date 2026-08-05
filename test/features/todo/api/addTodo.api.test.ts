import { describe, it, expect } from 'vitest';
import { addTodoEndpoint } from '@/features/todo/api/addTodo.api';

/**
 * Tests for the addTodo RTK Query endpoint configuration.
 * Verifies POST request setup and cache invalidation tags.
 */
describe('addTodoEndpoint', () => {
  // Should construct POST request with correct URL and body
  it('should return correct query config', () => {
    const result = addTodoEndpoint.query({ title: 'Test Todo' });
    expect(result).toEqual({
      url: '/todos',
      method: 'POST',
      body: { title: 'Test Todo' },
    });
  });

  // Should invalidate the todo list cache after adding
  it('should have correct invalidatesTags', () => {
    expect(addTodoEndpoint.invalidatesTags).toEqual([
      { type: 'Todo', id: 'LIST' },
    ]);
  });
});
