import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Keep large third-party libraries in stable, cacheable chunks.
// Pages are split separately with React.lazy in src/routes.js.
function manualChunks(id) {
  if (!id.includes('node_modules')) return undefined

  if (
    id.includes('/react/') ||
    id.includes('/react-dom/') ||
    id.includes('/scheduler/') ||
    id.includes('/react-router') ||
    id.includes('/@remix-run/')
  ) {
    return 'react-vendor'
  }

  if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) {
    return 'motion-vendor'
  }

  if (id.includes('/lucide-react/')) {
    return 'icons-vendor'
  }

  return undefined
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks,
      },
    },
  },
})
