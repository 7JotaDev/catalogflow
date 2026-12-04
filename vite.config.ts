/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Publicado no GitHub Pages em https://7jotadev.github.io/catalogflow/
  base: '/catalogflow/',
  plugins: [react(), tailwindcss()],
  test: {
    // As regras de negócio não dependem do navegador, então os testes rodam em Node.
    environment: 'node',
  },
})
