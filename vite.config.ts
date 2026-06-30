import { defineConfig } from 'vite'
import path from 'path';
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: { //设置 @开头的绝对路径导入
    alias: {
      '@': path.resolve(__dirname, 'src')  // ✅ 与 tsconfig 保持一致
    }
  }
})
