import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import anchor from "markdown-it-anchor";
import { createHighlighter } from "shiki";
import { SECTIONS, sectionOf } from "./chapters.mjs";
import { renderPage } from "./templates/page.mjs";
import { renderHome } from "./templates/home.mjs";

const ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");
const UPSTREAM = path.join(ROOT, "upstream/omarchy");
const CONTENT = path.join(ROOT, "content");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");

// 站点部署在子路径时设置 BASE，例如 BASE=/manual/ npm run build
export const BASE = (process.env.BASE || "/").replace(/\/*$/, "/");
// 站点绝对地址，用于 canonical / og:url / sitemap
export const ORIGIN = (process.env.SITE_ORIGIN || "").replace(/\/$/, "");

const log = (...a) => console.log(...a);

/* ------------------------------------------------------------------ 读章节 */

function chapterFiles() {
  if (!fs.existsSync(path.join(UPSTREAM, "manual"))) {
    console.error(
      "\n  找不到上游手册原文（upstream/omarchy/manual）。\n" +
      "  先运行 \x1b[36mnpm run sync\x1b[0m 拉取原文，再构建。\n"
    );
    process.exit(1);
  }
  return fs
    .readdirSync(path.join(UPSTREAM, "manual"))
    .filter((f) => /^\d\d-.*\.md$/.test(f))
    .sort();
}

function loadChapters() {
  return chapterFiles().map((file) => {
    const num = Number(file.slice(0, 2));
    const slug = file.replace(/^\d\d-/, "").replace(/\.md$/, "");
    const zhPath = path.join(CONTENT, file);
    const translated = fs.existsSync(zhPath);
    const raw = fs.readFileSync(translated ? zhPath : path.join(UPSTREAM, "manual", file), "utf8");
    const m = raw.match(/^#\s+(.+?)\s*$/m);
    const title = m ? m[1].replace(/\s*\{#[\w-]+\}\s*$/, "") : slug;
    const body = raw.replace(/^#\s+.+?\s*$/m, "").trim();
    return { file, num, slug, title, body, translated, url: `${BASE}${slug}/` };
  });
}

/* ------------------------------------------------------- markdown 渲染管线 */

// 支持 `## 标题 {#custom-id}`，用于让中文标题保留上游英文锚点
function slugify(s) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\s]+/g, "-")
    .replace(/[^\p{Script=Han}\p{L}\p{N}_-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function makeRenderer(highlighter) {
  const md = new MarkdownIt({
    html: true,
    linkify: false,
    typographer: false,
    highlight(code, lang) {
      const known = highlighter.getLoadedLanguages();
      const l = known.includes(lang) ? lang : "text";
      const html = highlighter.codeToHtml(code, { lang: l, theme: "omarchy-zh" });
      const label = lang && lang !== "text" ? lang : "";
      return `<figure class="code"${label ? ` data-lang="${label}"` : ""}>${html}</figure>`;
    },
  });

  // {#custom-id}
  md.core.ruler.before("linkify", "custom_heading_id", (state) => {
    for (let i = 0; i < state.tokens.length; i++) {
      const t = state.tokens[i];
      if (t.type !== "heading_open") continue;
      const inline = state.tokens[i + 1];
      if (!inline || inline.type !== "inline") continue;
      const mm = inline.content.match(/\s*\{#([\w-]+)\}\s*$/);
      if (!mm) continue;
      inline.content = inline.content.replace(/\s*\{#[\w-]+\}\s*$/, "");
      const last = inline.children?.at(-1);
      if (last && last.type === "text") last.content = last.content.replace(/\s*\{#[\w-]+\}\s*$/, "");
      t.attrSet("id", mm[1]);
      t.meta = { ...(t.meta || {}), fixedId: true };
    }
  });

  md.use(anchor, {
    level: [2, 3, 4],
    slugify,
    permalink: anchor.permalink.linkInsideHeader({ symbol: "#", placement: "after", class: "anchor" }),
    uniqueSlugStartIndex: 2,
  });

  // 快捷键：把 `Super + Space` 之类的行内代码渲染成键帽
  const HOTKEY = /^[A-Z][A-Za-z0-9]*(?: \+ [A-Za-z0-9][A-Za-z0-9]*)+$/;
  md.renderer.rules.code_inline = (tokens, idx) => {
    const c = tokens[idx].content;
    if (HOTKEY.test(c)) {
      const keys = c.split(" + ").map((k) => `<kbd>${k}</kbd>`).join('<span class="plus">+</span>');
      return `<span class="hotkey">${keys}</span>`;
    }
    return `<code>${md.utils.escapeHtml(c)}</code>`;
  };

  // 链接改写：章节互链 / 图片路径 / 外链新窗口
  const defLink = md.renderer.rules.link_open || ((t, i, o, e, s) => s.renderToken(t, i, o));
  md.renderer.rules.link_open = (tokens, idx, opts, env, self) => {
    const t = tokens[idx];
    const href = t.attrGet("href") || "";
    const rewritten = rewriteHref(href);
    t.attrSet("href", rewritten);
    if (/^https?:\/\//.test(rewritten)) {
      t.attrSet("target", "_blank");
      t.attrSet("rel", "noopener");
      t.attrJoin("class", "ext");
    }
    return defLink(tokens, idx, opts, env, self);
  };

  const defImg = md.renderer.rules.image;
  md.renderer.rules.image = (tokens, idx, opts, env, self) => {
    const t = tokens[idx];
    t.attrSet("src", rewriteHref(t.attrGet("src") || ""));
    t.attrSet("loading", "lazy");
    t.attrSet("decoding", "async");
    return defImg(tokens, idx, opts, env, self);
  };

  return md;
}

function rewriteHref(href) {
  if (/^(https?:|mailto:|#|data:)/.test(href)) return href;
  let m = href.match(/^(?:\.\/)?(\d\d)-([a-z0-9-]+)\.md(#.*)?$/i);
  if (m) return `${BASE}${m[2]}/${m[3] || ""}`;
  m = href.match(/^\.\.\/themes\/(.+)$/);
  if (m) return `${BASE}themes/${m[1]}`;
  m = href.match(/^images\/(.+)$/);
  if (m) return `${BASE}images/${m[1]}`;
  return href;
}

/* ------------------------------------------------------------- 本页大纲 */

function outlineOf(html) {
  const items = [];
  const re = /<h([23])\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  let m;
  while ((m = re.exec(html))) {
    const text = m[3].replace(/<a class="anchor"[\s\S]*?<\/a>/g, "").replace(/<[^>]+>/g, "").trim();
    if (text) items.push({ level: Number(m[1]), id: m[2], text });
  }
  return items;
}

/* -------------------------------------------------------------- 搜索索引 */

function plainText(html) {
  return html
    .replace(/<figure class="code"[\s\S]*?<\/figure>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* --------------------------------------------------------------- 资源拷贝 */

function copyDir(from, to, filter = () => true) {
  if (!fs.existsSync(from)) return 0;
  fs.mkdirSync(to, { recursive: true });
  let n = 0;
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, e.name);
    const dst = path.join(to, e.name);
    if (e.isDirectory()) n += copyDir(src, dst, filter);
    else if (filter(src)) { fs.copyFileSync(src, dst); n++; }
  }
  return n;
}

function copyAssets(chapters) {
  const imgs = copyDir(path.join(UPSTREAM, "manual/images"), path.join(DIST, "images"));

  // 只拷贝正文引用到的主题预览图
  const referenced = new Set();
  for (const c of chapters) {
    for (const m of c.body.matchAll(/\.\.\/themes\/([^)\s]+)/g)) referenced.add(m[1]);
  }
  let themes = 0;
  for (const rel of referenced) {
    const src = path.join(UPSTREAM, "themes", rel);
    if (!fs.existsSync(src)) { console.warn("  ! 缺少主题图:", rel); continue; }
    const dst = path.join(DIST, "themes", rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    themes++;
  }
  const pub = copyDir(PUBLIC, DIST);
  return { imgs, themes, pub };
}

/* ------------------------------------------------------------------ 构建 */

async function build() {
  const t0 = Date.now();
  const chapters = loadChapters();

  const theme = JSON.parse(fs.readFileSync(path.join(ROOT, "src/shiki-theme.json"), "utf8"));
  const highlighter = await createHighlighter({
    themes: [theme],
    langs: ["bash", "shell", "ini", "toml", "json", "yaml", "lua", "javascript", "typescript",
            "python", "ruby", "css", "html", "xml", "diff", "text", "vim", "desktop", "systemd"]
      .filter((l) => !["desktop", "systemd"].includes(l)),
  });
  const md = makeRenderer(highlighter);

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  const nav = SECTIONS.map((s) => ({
    ...s,
    chapters: chapters.filter((c) => sectionOf(c.num).id === s.id),
  }));

  const searchIndex = [];

  for (const [i, c] of chapters.entries()) {
    const html = md.render(c.body);
    const outline = outlineOf(html);
    const page = renderPage({
      chapter: c,
      html,
      outline,
      nav,
      prev: chapters[i - 1] ?? null,
      next: chapters[i + 1] ?? null,
      base: BASE,
      origin: ORIGIN,
      total: chapters.length,
    });
    const dir = path.join(DIST, c.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), page);

    searchIndex.push({
      n: c.num,
      s: c.slug,
      t: c.title,
      h: outline.map((o) => o.text),
      x: plainText(html).slice(0, 6000),
    });
  }

  fs.writeFileSync(path.join(DIST, "index.html"), renderHome({ nav, chapters, base: BASE, origin: ORIGIN }));
  fs.writeFileSync(path.join(DIST, "search-index.json"), JSON.stringify(searchIndex));
  fs.writeFileSync(
    path.join(DIST, "404.html"),
    renderPage({
      chapter: { num: 0, slug: "404", title: "页面走丢了", translated: true },
      html: `<p>这个地址不存在。也许章节被重命名了，或者链接来自旧版手册。</p><p><a href="${BASE}">回到手册目录 →</a></p>`,
      outline: [], nav, prev: null, next: null, base: BASE, origin: ORIGIN, total: chapters.length,
    })
  );

  const assets = copyAssets(chapters);
  writeSitemap(chapters);

  const done = chapters.filter((c) => c.translated).length;
  log(`\n  构建完成  ${Date.now() - t0}ms`);
  log(`  章节 ${chapters.length}  已翻译 ${done}/${chapters.length}`);
  log(`  资源 截图 ${assets.imgs} · 主题图 ${assets.themes} · public ${assets.pub}`);
  if (done < chapters.length) {
    log(`  未翻译：${chapters.filter((c) => !c.translated).map((c) => String(c.num).padStart(2, "0")).join(" ")}`);
  }
  log(`  输出 → dist/\n`);
}

function writeSitemap(chapters) {
  const origin = ORIGIN || "https://example.com";
  const urls = [`${origin}${BASE}`, ...chapters.map((c) => `${origin}${c.url}`)];
  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u}</loc></url>`)
      .join("\n")}\n</urlset>\n`
  );
  fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}${BASE}sitemap.xml\n`);
}

await build();

if (process.argv.includes("--watch")) {
  let timer;
  const rebuild = () => { clearTimeout(timer); timer = setTimeout(() => build().catch(console.error), 120); };
  for (const dir of [CONTENT, path.join(ROOT, "src"), PUBLIC]) {
    if (fs.existsSync(dir)) fs.watch(dir, { recursive: true }, rebuild);
  }
  log("  监听中… 修改 content/ 或 src/ 会自动重建\n");
}
