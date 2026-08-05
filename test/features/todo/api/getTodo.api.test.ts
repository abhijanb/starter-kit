import { describe, it, expect } from 'vitest';
import { getTodosEndpoint } from '@/features/todo/api/getTodo.api';

/**
 * Tests for the getTodos RTK Query endpoint configuration.
 * Verifies query parameters and URL construction.
 */
describe('getTodosEndpoint', () => {
  // Should construct correct URL and params for pagination
  it('should return correct query config', () => {
    const result = getTodosEndpoint.query({ page: 1, pageSize: 10 });
    expect(result).toEqual({
      url: '/todos',
      params: { page: 1, pageSize: 10 },
    });
  });

  // Should apply default page=1 and pageSize=10 when not provided
  it('should use default values', () => {
    const result = getTodosEndpoint.query({});
    expect(result).toEqual({
      url: '/todos',
      params: { page: 1, pageSize: 10 },
    });
  });
});
