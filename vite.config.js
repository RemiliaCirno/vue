// vite.config.js

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 原来这份是从 vue-cli 那套直接搬过来的：outputDir / publicPath / assetsDir('public') / indexPath
// 这些键 vite 都不认，最后还用 module.exports 导出，配置整个被忽略（走的是 vite 默认值）。
// 下面按 vite 的配置名写回同样的行为：输出 dist、站点根路径、静态资源进 assets。

export default defineConfig({
  plugins: [vue()],

  // 基本路径
  base: '/',

  // 输出文件目录
  build: {
    outDir: 'dist',
    // 静态资源目录
    assetsDir: 'assets',
    // 生成生产环境 sourceMap
    sourceMap: false,
  },

  // dev server 行为
  server: {
    open: false,
    host: '0.0.0.0',
    port: 8080,
    https: false,
  },
});
