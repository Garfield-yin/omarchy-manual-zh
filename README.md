# Omarchy 中文手册

**🔗 在线阅读：<https://garfield-yin.github.io/omarchy-manual-zh/>**

[Omarchy](https://omarchy.org) 官方手册的**非官方**中文翻译站 —— 全 51 章，术语保留英文原文。

原文来自 MIT 许可的 [basecamp/omarchy](https://github.com/basecamp/omarchy) 仓库 `manual/` 目录。
详细的版权与来源说明见 [NOTICE.md](NOTICE.md)。

---

## 这是什么

一个零框架的静态站生成器：把上游的英文 Markdown 与中文译文合成一套纯静态 HTML/CSS，
没有任何前端框架运行时，可以部署到任何静态托管上。

设计上走终端美学 —— 深色底、等宽字体承载「机器语言」（章节编号、标签、代码、快捷键），
无衬线字体承载中文正文，行高 1.85，兼顾长文阅读。

**站点功能**

- 51 章按 6 个主题分组的侧边栏导航，当前章节高亮
- 本页大纲（右栏），随滚动高亮当前小节
- 全站中文搜索（`/` 或 `Cmd/Ctrl + K`），索引标题、小节与正文
- `` `Super + Space` `` 这类行内代码自动渲染成键帽样式
- 代码块语法高亮（构建期完成，零运行时开销）+ 一键复制
- 上下章导航、sitemap.xml、robots.txt、响应式与打印样式

## 快速开始

```bash
npm install
npm run sync     # 克隆/拉取上游手册原文到 upstream/
npm run build    # 生成 dist/
npm run serve    # 本地预览 http://localhost:4321
```

开发时用 `npm run dev`，它会监听 `content/`、`src/`、`public/` 并自动重建。

## 目录结构

```
content/          中文译文，51 个 .md，文件名与上游一一对应
upstream/omarchy/ 上游稀疏检出（.gitignore，由 npm run sync 管理）
src/
  build.mjs       构建入口：markdown → HTML
  chapters.mjs    章节分组配置（侧边栏的 6 个大类）
  shiki-theme.json 代码高亮配色
  templates/      页面模板（layout / page / home）
public/assets/    style.css 与 app.js，原样拷进 dist/
scripts/
  sync-upstream.mjs 上游同步与「哪些章节需要重译」报告
dist/             构建产物
```

## 跟上游同步

Omarchy 迭代很快，手册也会跟着改。同步流程是有状态的 ——
`.sync-state.json` 记录了上次「翻译已对齐」时每章原文的哈希：

```bash
npm run sync              # 拉取上游，列出新增/改动/删除的章节
npm run sync -- --diff    # 额外打印改动章节的原文 diff
# …按报告更新 content/ 下对应文件…
npm run sync -- --accept  # 把当前上游状态记为新基准
npm run build
```

某一章没有对应的 `content/<文件名>` 时，构建不会失败：该章会回退到英文原文，
并在页面顶部显示「本章尚未翻译」的提示，同时构建日志会列出未翻译的章节号。

## 翻译约定

- **技术术语保留英文**：Hyprland、Quickshell、tiling、dotfiles、workspace、
  agent、harness，以及所有命令、路径、配置键、包名、应用名。
- **快捷键原样保留**：写成 `` `Super + Space` ``，构建时会自动渲染成键帽。
  务必保持 `键 + 键` 的空格格式，否则识别不到。
- **保留原文的 Markdown 结构**：标题层级、图片引用、链接目标一律不动，
  这样上游 diff 才能对得上。
- **章节互链写上游的相对路径**（`[导航](04-navigation.md)`），
  构建时会自动改写成 `/navigation/`。
- **中文标题需要保留英文锚点**时，用 `## 快捷补全 {#quick-completions}`。
  上游有跨章锚点链接指向这些位置，改了会断链。
- 语气跟随原文 —— DHH 写得直接、有主张，译文不要翻成说明书腔。

## 部署

产物是纯静态文件，`dist/` 直接丢给任何静态托管即可。

| 平台 | 做法 |
| --- | --- |
| Vercel | 仓库已含 `vercel.json`，导入即可 |
| Netlify | 仓库已含 `netlify.toml` |
| Cloudflare Pages | 构建命令 `npm run sync -- --accept && npm run build`，输出目录 `dist` |
| GitHub Pages | 已含 `.github/workflows/deploy.yml`，自动推导子路径，每周检查上游更新 |
| nginx / 任意静态服务器 | 把 `dist/` 作为站点根目录 |

GitHub Actions 工作流会自动推导部署地址：有 `public/CNAME` 就按根路径 + 该域名构建，
否则按 `/<仓库名>/` + `https://<用户名>.github.io` 构建。想覆盖，设置仓库变量
`BASE_PATH` / `SITE_ORIGIN` 即可。

**手动部署到子路径**（例如 `example.com/manual/`）时，设置 `BASE` 环境变量：

```bash
BASE=/manual/ SITE_ORIGIN=https://example.com npm run build
```

`SITE_ORIGIN` 只影响 `sitemap.xml` 和 `robots.txt` 里的绝对地址。

## 许可证

中文译文与站点代码：[MIT](LICENSE)。
手册原文 © David Heinemeier Hansson，同样以 MIT 许可证发布 —— 见 [NOTICE.md](NOTICE.md)。

翻译若与原文有出入，以[英文原文](https://omarchy.org/manual/)为准。
