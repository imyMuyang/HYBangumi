import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// ... 保持你原有的其他 import 不变

export default defineConfig({
  plugins: [vue()],
  // ... 保持你原有的 resolve 等其他配置不变

  // 添加以下 server 配置解决跨域
  server: {
    proxy: {
      headers: {
        'User-Agent': 'HYBangumi/1.0.0 (https://github.com/imyMuyang/HYBangumi)'
      }
    }
  }
})
