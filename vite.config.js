import {defineConfig} from 'vite';
import checker from 'vite-plugin-checker';

export default defineConfig({
  plugins: [
    checker({
      // TypeScript type checking
      typescript: {
        root: process.cwd(),
        tsconfigPath: 'tsconfig.json',
        buildMode: true, // Check on build too
      },
      // ESLint checking
      eslint: {
        lintCommand: 'eslint . --ext .ts,.tsx',
        dev: {
          logLevel: ['error', 'warning'],
        },
      },
      // Show overlay in browser on errors
      overlay: {
        initialIsOpen: false,
        position: 'br', // bottom-right
        badgeStyle: 'background: #ff0000; color: #fff;',
      },
      // Terminal output
      terminal: true,
      enableBuild: true, // Check during production builds
    }),
  ],

  // Build configuration
  build: {
    // Generate source maps for debugging
    sourcemap: true,

    // Target modern browsers
    target: 'es2022',

    // Minify for production
    minify: 'esbuild',

    // Optimize chunks
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor code for better caching
          vendor: ['lit'],
        },
      },
    },

    // Warn on large chunks
    chunkSizeWarningLimit: 500,
  },

  // Development server
  server: {
    port: 3000,
    strictPort: false,
    open: true,
  },

  // Preview server (for testing production build)
  preview: {
    port: 4173,
    strictPort: false,
  },
});
