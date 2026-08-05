import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { usePagination } from '@/hooks/usePagination';

/**
 * Tests for the usePagination hook.
 * Manages pagination state including page navigation and boundary checks.
 */
describe('usePagination', () => {
  // Should initialize with page 1 and calculate total pages correctly
  it('should initialize with default values', () => {
    const { result } = renderHook(() => usePagination({ totalItems: 50 }));
    expect(result.current.page).toBe(1);
    expect(result.current.pageSize).toBe(10);
    expect(result.current.totalPages).toBe(5);
  });

  // Should increment page number when nextPage is called
  it('should navigate to next page', () => {
    const { result } = renderHook(() => usePagination({ totalItems: 50 }));
    act(() => result.current.nextPage());
    expect(result.current.page).toBe(2);
  });

  // Should decrement page number when prevPage is called
  it('should navigate to previous page', () => {
    const { result } = renderHook(() => usePagination({ totalItems: 50, initialPage: 2 }));
    act(() => result.current.prevPage());
    expect(result.current.page).toBe(1);
  });

  // Should stay at page 1 when trying to go below minimum
  it('should not go below page 1', () => {
    const { result } = renderHook(() => usePagination({ totalItems: 50 }));
    act(() => result.current.prevPage());
    expect(result.current.page).toBe(1);
  });

  // Should stay at last page when trying to go above maximum
  it('should not go above total pages', () => {
    const { result } = renderHook(() => usePagination({ totalItems: 50, initialPage: 5 }));
    act(() => result.current.nextPage());
    expect(result.current.page).toBe(5);
  });
});
