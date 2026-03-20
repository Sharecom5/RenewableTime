import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    assetsDir: '', // Put JS/CSS directly in the root to avoid path issues
    sourcemap: false,
    target: 'es2020',
  }
})
