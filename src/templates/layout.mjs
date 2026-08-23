import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const LOGO_ASCII = fs.readFileSync(path.join(HERE, "../assets/logo.txt"), "utf8").replace(/\s+$/, "");

export const SITE = {
  name: "Omarchy 中文手册",
  short: "OMARCHY",
  desc: "Omarchy 官方手册的中文翻译 —— 基于 Arch Linux、Hyprland 与 Quickshell 的现代化 Linux 桌面系统完整指南。",
  upstream: "https://omarchy.org/manual/",
  repo: "https://github.com/basecamp/omarchy",
};

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const pad = (n) => String(n).padStart(2, "0");

/* 站点图标：用 Omarchy 方块字形，避免外部请求 */
const FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#16161e"/><path d="M9 8h5v16H9zM18 8h5v16h-5zM9 14h14v4H9z" fill="#82aaff"/></svg>`
  );

export function head({ title, desc, base, canonical, altEn }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#16161e">
<link rel="icon" href="${FAVICON}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ""}
${altEn ? `<link rel="alternate" hreflang="en" href="${esc(altEn)}">` : ""}
${canonical ? `<link rel="alternate" hreflang="zh-Hans" href="${esc(canonical)}">` : ""}
<meta property="og:type" content="article">
${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ""}
<meta property="og:locale" content="zh_CN">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="${base}assets/style.css">
<script>window.__BASE__=${JSON.stringify(base)};</script>`;
}

export function topbar({ base }) {
  return `<header class="topbar">
  <button class="icon-btn nav-toggle" aria-label="打开章节目录" aria-expanded="false">
    <span class="bars"></span>
  </button>
  <a class="brand" href="${base}">
    <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="brand-text">${SITE.short}<em>中文手册</em></span>
  </a>
  <button class="search-trigger" data-search-open>
    <svg class="sicon" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.6" stroke="currentColor" stroke-width="1.5"/><path d="M10.6 10.6 14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
    <span class="slabel">搜索手册</span>
    <kbd>/</kbd>
  </button>
  <nav class="topnav">
    <a href="${SITE.upstream}" target="_blank" rel="noopener">英文原文</a>
    <a href="${SITE.repo}" target="_blank" rel="noopener">Omarchy</a>
  </nav>
</header>`;
}

export function sidebar({ nav, current, base }) {
  const sections = nav
    .map(
      (s) => `<section class="nav-sec">
    <h2 class="nav-sec-title">${esc(s.label)}</h2>
    <ul>${s.chapters
      .map(
        (c) => `<li><a class="nav-item${c.slug === current ? " is-active" : ""}" href="${c.url}"${
          c.slug === current ? ' aria-current="page"' : ""
        }><span class="n">${pad(c.num)}</span><span class="t">${esc(c.title)}</span></a></li>`
      )
      .join("")}</ul>
  </section>`
    )
    .join("\n");

  return `<aside class="sidebar" id="sidebar">
  <div class="sidebar-inner">
    <a class="nav-home${current === "" ? " is-active" : ""}" href="${base}"><span class="n">◇</span><span class="t">目录总览</span></a>
    ${sections}
  </div>
</aside>
<div class="scrim" data-nav-close hidden></div>`;
}

export function footer({ base }) {
  return `<footer class="site-footer">
  <div class="foot-grid">
    <div class="foot-col">
      <div class="foot-mark">${SITE.short} <em>中文手册</em></div>
      <p class="foot-note">本站是 Omarchy 官方手册的<strong>非官方</strong>中文翻译，内容随上游更新。翻译若与原文有出入，以<a href="${SITE.upstream}" target="_blank" rel="noopener">英文原文</a>为准。</p>
    </div>
    <div class="foot-col">
      <h3>原始项目</h3>
      <ul>
        <li><a href="https://omarchy.org/" target="_blank" rel="noopener">omarchy.org</a></li>
        <li><a href="${SITE.repo}" target="_blank" rel="noopener">basecamp/omarchy</a></li>
        <li><a href="${SITE.upstream}" target="_blank" rel="noopener">The Omarchy Manual</a></li>
      </ul>
    </div>
    <div class="foot-col">
      <h3>相关</h3>
      <ul>
        <li><a href="https://hypr.land/" target="_blank" rel="noopener">Hyprland</a></li>
        <li><a href="https://quickshell.org/" target="_blank" rel="noopener">Quickshell</a></li>
        <li><a href="https://archlinux.org/" target="_blank" rel="noopener">Arch Linux</a></li>
      </ul>
    </div>
  </div>
  <div class="foot-legal">
    <span>手册原文 © David Heinemeier Hansson，依 MIT 许可证发布并翻译。</span>
    <span>中文翻译同样以 MIT 许可证提供。</span>
  </div>
</footer>`;
}

export function searchModal() {
  return `<div class="search-modal" id="search" hidden>
  <div class="search-scrim" data-search-close></div>
  <div class="search-panel" role="dialog" aria-modal="true" aria-label="搜索手册">
    <div class="search-bar">
      <svg class="sicon" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.6" stroke="currentColor" stroke-width="1.5"/><path d="M10.6 10.6 14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      <input type="search" id="search-input" placeholder="搜索章节、标题或正文…" autocomplete="off" spellcheck="false">
      <kbd>Esc</kbd>
    </div>
    <div class="search-results" id="search-results"><p class="search-hint">输入关键词开始搜索。支持中文与 <code>hyprland</code> 之类的英文术语。</p></div>
  </div>
</div>`;
}

export function scripts({ base }) {
  return `<script src="${base}assets/app.js" defer></script>`;
}
