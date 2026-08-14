import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this project from https://rahmanazhar.github.io/e-plantShopping/
// so every emitted asset URL has to be prefixed with the repository name.
// This string MUST match the repository name exactly — if the repo is renamed
// and this is not, every asset 404s and the deployed page renders blank.
export default defineConfig({
  base: '/e-plantShopping/',
  plugins: [react(), tailwindcss()],
})
