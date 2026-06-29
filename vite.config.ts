import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projectImagesPlugin } from './vite/projectImagesPlugin.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), projectImagesPlugin()],
})
