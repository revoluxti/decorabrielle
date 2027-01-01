import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Na prévia do GitHub Pages o site fica em /<repositório>/.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
