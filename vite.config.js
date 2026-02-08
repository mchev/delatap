import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    open: true, // ouvre le navigateur au lancement de npm run dev
  },
})
