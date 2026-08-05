import { describe, it, expect } from 'vitest';
import { cn } from '@/utils/cn';

/**
 * Tests for the cn (class name) utility function.
 * Merges class names together, filtering out falsy values.
 */
describe('cn', () => {
  // Should concatenate multiple class names with spaces
  it('should merge class names', () => {
    const result = cn('class1', 'class2');
    expect(result).toBe('class1 class2');
  });

  // Should filter out undefined, null, and false values
  it('should handle undefined and false values', () => {
    const result = cn('class1', undefined, false, 'class2');
    expect(result).toBe('class1 class2');
  });

  // Should return empty string when no arguments provided
  it('should return empty string for no arguments', () => {
    const result = cn();
    expect(result).toBe('');
  });
});
