import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@workspace/views': resolve(__dirname, '../../packages/views/src'),
      '@workspace/orianna': resolve(__dirname, '../../packages/orianna/src'),
      '@workspace/core': resolve(__dirname, '../../packages/core/src'),
    },
  },
  server: {
    port: 3000,
  },
})
