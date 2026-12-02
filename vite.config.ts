import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: {
    rollupOptions: {
      // The kids version is a second page of the same app, at /kids/.
      input: { main: 'index.html', kids: 'kids/index.html' },
    },
  },
})
