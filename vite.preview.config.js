// Construit un aperçu autonome (un seul fichier HTML) : npm run build:preview
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: { outDir: 'preview', assetsInlineLimit: 100000000 },
})
