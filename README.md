# Vicky Profile

Astro + Tailwind CSS 个人网站（生活杂志 / 成长档案馆）。

## 本地预览
```bash
npm install
npm run dev      # 打开终端提示的地址，注意带 /vicky-profile/ 前缀
npm run build    # 输出纯静态 dist/
```

## 改内容
所有文章在 `src/content/` 下的 Markdown：`books`、`citywalk`、`travel`、`career-notes`、`doing`。
- 新增文章：在对应目录新建 `.md`，frontmatter 参考同目录已有文件。
- Citywalk / 旅行的图片清单写在 frontmatter 的 `spots` 里。
- Vlog：`doing/` 下 `kind: vlog` + `link: 小红书链接`，只生成卡片，点击跳外链。
- 基本 / 职业 / 性格 / 爱好页的静态文字在 `src/pages/*.astro`。
- 图片放 `public/images/`，frontmatter 里写 `/images/xxx.jpg`。

## 部署到 GitHub Pages
1. 修改 `astro.config.mjs` 的 `site`（你的 GitHub 用户名）和 `base`（仓库名）。
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
3. 推送到 `main`，`.github/workflows/deploy.yml` 会自动构建并发布。
