import { head, topbar, sidebar, footer, searchModal, scripts, SITE, esc } from "./layout.mjs";

const pad = (n) => String(n).padStart(2, "0");

function outlineHtml(outline) {
  if (outline.length < 2) return "";
  return `<aside class="outline">
  <div class="outline-inner">
    <h2 class="outline-title">本页大纲</h2>
    <nav><ul>${outline
      .map((o) => `<li class="lv${o.level}"><a href="#${o.id}">${esc(o.text)}</a></li>`)
      .join("")}</ul></nav>
  </div>
</aside>`;
}

function pagerHtml(prev, next) {
  if (!prev && !next) return "";
  const card = (c, dir) =>
    c
      ? `<a class="pager-card ${dir}" href="${c.url}">
      <span class="pager-dir">${dir === "prev" ? "← 上一章" : "下一章 →"}</span>
      <span class="pager-title"><b>${pad(c.num)}</b> ${esc(c.title)}</span>
    </a>`
      : `<span class="pager-card empty"></span>`;
  return `<nav class="pager">${card(prev, "prev")}${card(next, "next")}</nav>`;
}

export function renderPage({ chapter, html, outline, nav, prev, next, base, origin = "", total }) {
  const section = nav.find((s) => s.chapters.some((c) => c.slug === chapter.slug));
  const isReal = chapter.num > 0;
  const title = `${chapter.title} — ${SITE.name}`;
  const desc = `${SITE.name} 第 ${pad(chapter.num)} 章：${chapter.title}。${SITE.desc}`;

  const untranslatedNotice = isReal && chapter.translated === false
    ? `<div class="callout warn"><strong>本章尚未翻译。</strong>下面显示的是英文原文，中文版本正在补齐中。</div>`
    : "";

  return `<!doctype html>
<html lang="zh-CN">
<head>
${head({
  title, desc, base,
  canonical: origin && isReal ? `${origin}${base}${chapter.slug}/` : "",
  altEn: isReal ? `${SITE.upstream}${chapter.slug}/` : "",
})}
</head>
<body>
${topbar({ base })}
<div class="shell">
${sidebar({ nav, current: chapter.slug, base })}
<main class="content" id="content">
  <article class="prose">
    <header class="chapter-head">
      ${isReal ? `<div class="eyebrow"><span class="chap-no">第 ${pad(chapter.num)} 章</span>${
        section ? `<span class="sep">/</span><span class="chap-sec">${esc(section.label)}</span>` : ""
      }<span class="sep">/</span><span class="chap-of">共 ${total} 章</span></div>` : ""}
      <h1>${esc(chapter.title)}</h1>
    </header>
    ${untranslatedNotice}
    ${html}
  </article>
  ${pagerHtml(prev, next)}
${footer({ base })}
</main>
${outlineHtml(outline)}
</div>
${searchModal()}
${scripts({ base })}
</body>
</html>`;
}
