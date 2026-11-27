import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, isPreview }) => {
  // Local dev stays at /. Production builds and preview default to /the-lesson/ for GitHub Pages.
  // Override with VITE_BASE if needed (include the trailing slash).
  const base = process.env.VITE_BASE ?? (command === 'build' || isPreview ? '/the-lesson/' : '/')

  return {
    base,
    plugins: [react(), tailwindcss()],
    build: { chunkSizeWarningLimit: 700 },
    server: {
      host: '0.0.0.0',
      port: 5174,
      allowedHosts: true,
      strictPort: true,
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
      strictPort: true,
    },
  }
})
