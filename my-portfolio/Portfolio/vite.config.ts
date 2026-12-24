import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Prevent EMFILE errors on CI/build containers with low file-descriptor limits (e.g. AWS Amplify)
      maxParallelFileOps: 50,
    },
  },
})
