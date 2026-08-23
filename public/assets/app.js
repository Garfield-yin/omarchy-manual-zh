/* Omarchy 中文手册 — 交互层：搜索、目录抽屉、大纲高亮、代码复制 */
(() => {
  const BASE = window.__BASE__ || "/";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ------------------------------------------------------ 移动端目录抽屉 */
  const body = document.body;
  const toggle = $(".nav-toggle");
  const setNav = (open) => {
    body.classList.toggle("nav-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
  };
  toggle?.addEventListener("click", () => setNav(!body.classList.contains("nav-open")));
  $("[data-nav-close]")?.addEventListener("click", () => setNav(false));
  $$(".sidebar a").forEach((a) => a.addEventListener("click", () => setNav(false)));

  /* ------------------------------------------------------------ 代码复制 */
  $$("figure.code").forEach((fig) => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "复制";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(fig.querySelector("code")?.innerText ?? "");
        btn.textContent = "已复制";
        btn.classList.add("done");
        setTimeout(() => { btn.textContent = "复制"; btn.classList.remove("done"); }, 1600);
      } catch { btn.textContent = "复制失败"; setTimeout(() => (btn.textContent = "复制"), 1600); }
    });
    fig.appendChild(btn);
  });

  /* -------------------------------------------------------- 大纲滚动高亮 */
  const links = $$(".outline a");
  if (links.length) {
    const map = new Map();
    links.forEach((a) => {
      const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (el) map.set(el, a);
    });
    let active = null;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) {
          active?.classList.remove("is-active");
          active = map.get(e.target);
          active?.classList.add("is-active");
          break;
        }
      },
      { rootMargin: "-70px 0px -72% 0px", threshold: 0 }
    );
    map.forEach((_, el) => io.observe(el));
  }

  /* ---------------------------------------------------------------- 搜索 */
  const modal = $("#search");
  const input = $("#search-input");
  const out = $("#search-results");
  let index = null, loading = null, sel = 0, hits = [];

  const loadIndex = () =>
    (loading ??= fetch(BASE + "search-index.json")
      .then((r) => r.json())
      .then((d) => (index = d))
      .catch(() => (index = [])));

  function openSearch() {
    modal.hidden = false;
    body.style.overflow = "hidden";
    loadIndex().then(() => input.value && run(input.value));
    setTimeout(() => input.focus(), 20);
  }
  function closeSearch() {
    modal.hidden = true;
    body.style.overflow = "";
  }

  $$("[data-search-open]").forEach((b) => b.addEventListener("click", openSearch));
  $("[data-search-close]")?.addEventListener("click", closeSearch);

  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if (e.key === "Escape" && !modal.hidden) { closeSearch(); return; }
    if (!typing && e.key === "/") { e.preventDefault(); openSearch(); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if (modal.hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!hits.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length;
      paintSel();
    } else if (e.key === "Enter") {
      const a = $$(".sr-item", out)[sel];
      if (a) location.href = a.href;
    }
  });

  function paintSel() {
    const items = $$(".sr-item", out);
    items.forEach((a, i) => a.classList.toggle("is-sel", i === sel));
    items[sel]?.scrollIntoView({ block: "nearest" });
  }

  const mark = (text, q) => {
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  };

  function snippet(text, q) {
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return esc(text.slice(0, 110)) + "…";
    const s = Math.max(0, i - 34);
    const chunk = text.slice(s, s + 150);
    return (s > 0 ? "…" : "") + mark(chunk, q) + "…";
  }

  function run(raw) {
    const q = raw.trim().toLowerCase();
    hits = []; sel = 0;
    if (!q) {
      out.innerHTML = `<p class="search-hint">输入关键词开始搜索。支持中文与 <code>hyprland</code> 之类的英文术语。</p>`;
      return;
    }
    for (const c of index || []) {
      let score = 0, where = "";
      if (c.t.toLowerCase().includes(q)) score += 100;
      const h = c.h.find((x) => x.toLowerCase().includes(q));
      if (h) { score += 40; where = h; }
      if (c.x.toLowerCase().includes(q)) score += 10;
      if (score) hits.push({ c, score, where });
    }
    hits.sort((a, b) => b.score - a.score || a.c.n - b.c.n);

    if (!hits.length) {
      out.innerHTML = `<p class="search-empty">没有找到「${esc(raw.trim())}」相关内容。</p>`;
      return;
    }
    out.innerHTML =
      `<div class="sr-count">${hits.length} 个章节命中</div>` +
      hits
        .map(
          ({ c, where }) => `<a class="sr-item" href="${BASE}${c.s}/">
        <span class="sr-top"><span class="sr-n">${String(c.n).padStart(2, "0")}</span><span class="sr-title">${mark(c.t, q)}</span></span>
        <span class="sr-sub">${where ? "▸ " + mark(where, q) + " · " : ""}${snippet(c.x, q)}</span>
      </a>`
        )
        .join("");
    paintSel();
  }

  let t;
  input?.addEventListener("input", (e) => {
    clearTimeout(t);
    const v = e.target.value;
    t = setTimeout(() => loadIndex().then(() => run(v)), 90);
  });
})();
