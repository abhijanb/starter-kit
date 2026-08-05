import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '@/hooks/useDebounce';

/**
 * Tests for the useDebounce hook.
 * Delays updating a value until a specified time has passed without changes.
 */
describe('useDebounce', () => {
  // Should return the initial value immediately without delay
  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('test', 500));
    expect(result.current).toBe('test');
  });

  // Should delay value update until after the specified delay period
  it('should debounce value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 500 } }
    );

    // Update the value - should still show old value immediately
    rerender({ value: 'updated', delay: 500 });
    expect(result.current).toBe('initial');

    // Wait for debounce delay to complete
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
    });

    // Now the new value should be reflected
    expect(result.current).toBe('updated');
  });
});
