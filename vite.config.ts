import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  optimizeDeps: {
    // This tells Vite to pre-bundle these dependencies, which often resolves Rollup conflicts.
    include: ['@apollo/client/core', 'rxjs', 'tslib'],
  },
})
