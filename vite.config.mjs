import { defineConfig } from 'vite'

export default defineConfig({
  // Force the CJS dependency to be pre-bundled so the dynamic import hits
  // Vite's optimized-dep interop path in dev.
  optimizeDeps: {
    include: ['faux-esm-cjs'],
  },
  build: {
    minify: false,
  },
})
