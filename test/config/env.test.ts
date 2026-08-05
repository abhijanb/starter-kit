import { describe, it, expect, vi } from 'vitest';
import { env } from '@/config/env';

describe('env', () => {
  // Should load environment variables correctly
  it('should have required environment variables', () => {
    expect(env.apiBaseUrl).toBeDefined();
    expect(env.appName).toBeDefined();
    expect(env.environment).toBeDefined();
  });

  // Should correctly identify the current environment
  it('should detect test environment', () => {
    expect(env.isTest).toBe(true);
    expect(env.isDevelopment).toBe(false);
  });

  // Should have correct test environment values
  it('should have test environment values', () => {
    expect(env.apiBaseUrl).toBe('https://api.test.example.com');
    expect(env.appName).toBe('My App (Test)');
  });
});
