import {defineConfig} from 'vitest/config';

export default defineConfig({
  test: {
    // Use happy-dom (faster) or jsdom for DOM testing
    environment: 'happy-dom',

    // Global test utilities (optional - I prefer explicit imports)
    globals: false,

    // Setup files run before each test file
    setupFiles: ['./src/test/setup.ts'],

    // Coverage configuration
    coverage: {
      provider: 'v8', // or 'istanbul'
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.spec.ts',
        '**/*.test.ts',
        '**/*.config.ts',
        '**/types.ts',
        'dist/',
      ],
      // Enforce coverage thresholds
      lines: 80,
      functions: 80,
      branches: 75,
      statements: 80,
    },

    // Include/exclude patterns
    include: ['src/**/*.{test,spec}.ts'],
    exclude: ['node_modules', 'dist', 'build'],

    // Test timeout
    testTimeout: 10000,

    // Watch mode options
    watch: false,

    // Reporter
    reporters: ['verbose'],

    // Benchmark support (optional)
    benchmark: {
      include: ['src/**/*.bench.ts'],
    },
  },
});
