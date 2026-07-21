import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages 项目站地址：https://<user>.github.io/PROMPT/
  base: '/PROMPT/',
  plugins: [react(), tailwindcss()],
})
