// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// 部署到 GitHub Pages 前，请把 site 改成 https://<你的GitHub用户名>.github.io
// base 对应仓库名；如果仓库名不是 vicky-profile，请一并修改。
export default defineConfig({
  site: 'https://YOUR_GITHUB_USERNAME.github.io',
  base: '/vicky-profile',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
