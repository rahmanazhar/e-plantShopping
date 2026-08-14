import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this project from https://rahmanazhar.github.io/ParadiseNurseryReact/
// so every emitted asset URL has to be prefixed with the repository name.
export default defineConfig({
  base: '/ParadiseNurseryReact/',
  plugins: [react(), tailwindcss()],
})
