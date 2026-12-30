import { jest } from '@jest/globals';

// Mock console methods to avoid noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn(),
  debug: jest.fn(),
};

// Add any global setup for tests here

// Mock performance.now() if it doesn't exist (Node.js environment)
if (typeof performance === 'undefined') {
  global.performance = {
    now: jest.fn(() => Date.now()),
  } as unknown as Performance;
}

// Add any other global mocks needed for tests 