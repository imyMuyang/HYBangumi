import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      headers: {
        'User-Agent': 'HYBangumi/1.0.0 (https://github.com/imyMuyang/HYBangumi)'
      }
    }
  }
})
