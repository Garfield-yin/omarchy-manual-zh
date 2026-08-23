import { head, topbar, sidebar, footer, searchModal, scripts, SITE, esc, LOGO_ASCII } from "./layout.mjs";

const pad = (n) => String(n).padStart(2, "0");

const FEATURED = [
  { slug: "getting-started", kicker: "从这里开始", blurb: "安装、首次启动，以及开机后的头十分钟该做什么。" },
  { slug: "coming-from-mac-or-windows", kicker: "换系统的人", blurb: "把 macOS / Windows 的肌肉记忆映射到 Omarchy。" },
  { slug: "hotkeys", kicker: "查得最多", blurb: "全部快捷键速查，本手册最长的一章。" },
  { slug: "troubleshooting", kicker: "出问题时", blurb: "常见故障与修复思路。" },
];

export function renderHome({ nav, chapters, base, origin = "" }) {
  const bySlug = Object.fromEntries(chapters.map((c) => [c.slug, c]));

  const featured = FEATURED.filter((f) => bySlug[f.slug])
    .map((f) => {
      const c = bySlug[f.slug];
      return `<a class="feat-card" href="${c.url}">
      <span class="feat-kicker">${esc(f.kicker)}</span>
      <span class="feat-title"><b>${pad(c.num)}</b> ${esc(c.title)}</span>
      <span class="feat-blurb">${esc(f.blurb)}</span>
      <span class="feat-go">阅读 →</span>
    </a>`;
    })
    .join("");

  const toc = nav
    .map(
      (s) => `<section class="toc-sec">
    <h3 class="toc-sec-title"><span class="toc-rule"></span>${esc(s.label)}<span class="toc-count">${s.chapters.length}</span></h3>
    <ul class="toc-list">${s.chapters
      .map(
        (c) => `<li><a href="${c.url}"><span class="n">${pad(c.num)}</span><span class="t">${esc(c.title)}</span></a></li>`
      )
      .join("")}</ul>
  </section>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="zh-CN">
<head>
${head({
  title: `${SITE.name} — 完整目录`, desc: SITE.desc, base,
  canonical: origin ? `${origin}${base}` : "",
  altEn: SITE.upstream,
})}
</head>
<body class="is-home">
${topbar({ base })}
<div class="shell">
${sidebar({ nav, current: "", base })}
<main class="content" id="content">
  <section class="hero">
    <div class="hero-logo" aria-hidden="true"><pre>${esc(LOGO_ASCII)}</pre></div>
    <h1 class="hero-title">中文手册</h1>
    <p class="hero-sub">Omarchy 是一套开箱即用的 Linux 桌面系统，构建在 Arch Linux、Hyprland 与 Quickshell 之上。这里是官方手册全 ${chapters.length} 章的中文翻译。</p>
    <div class="hero-actions">
      <a class="btn primary" href="${bySlug["getting-started"]?.url || base}">开始阅读</a>
      <button class="btn ghost" data-search-open>搜索手册 <kbd>/</kbd></button>
    </div>
    <div class="hero-meta">
      <span><b>${chapters.length}</b> 章</span><i></i>
      <span>术语保留英文原文</span><i></i>
      <span>随上游同步</span>
    </div>
    <p class="hero-disclaim">非官方翻译 · 原文以 MIT 许可证发布 · 内容以<a href="${SITE.upstream}" target="_blank" rel="noopener">英文原文</a>为准</p>
  </section>

  <section class="feats">${featured}</section>

  <section class="toc">
    <h2 class="sec-heading"><span class="sec-num">目录</span>全部章节</h2>
    <div class="toc-grid">${toc}</div>
  </section>
${footer({ base })}
</main>
</div>
${searchModal()}
${scripts({ base })}
</body>
</html>`;
}
