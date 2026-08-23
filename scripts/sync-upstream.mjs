#!/usr/bin/env node
/**
 * 与上游 basecamp/omarchy 同步手册原文，并报告哪些章节需要重新翻译。
 *
 *   npm run sync            拉取上游，列出自上次同步以来变化的章节
 *   npm run sync -- --diff  额外打印每个变化章节的原文 diff
 *   npm run sync -- --accept 把当前上游状态标记为「已翻译到位」
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");
const UPSTREAM = path.join(ROOT, "upstream/omarchy");
const MANUAL = path.join(UPSTREAM, "manual");
const CONTENT = path.join(ROOT, "content");
const STATE = path.join(ROOT, ".sync-state.json");

const REPO = "https://github.com/basecamp/omarchy.git";
const BRANCH = process.env.OMARCHY_BRANCH || "quattro";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const git = (...a) => execFileSync("git", ["-C", UPSTREAM, ...a], { encoding: "utf8" }).trim();
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);

const C = { dim: "\x1b[2m", b: "\x1b[1m", g: "\x1b[32m", y: "\x1b[33m", r: "\x1b[31m", c: "\x1b[36m", x: "\x1b[0m" };

function ensureClone() {
  if (fs.existsSync(path.join(UPSTREAM, ".git"))) return;
  console.log(`  首次同步：正在克隆 ${REPO} (${BRANCH})…`);
  fs.mkdirSync(path.dirname(UPSTREAM), { recursive: true });
  execFileSync("git", ["clone", "--depth", "1", "--branch", BRANCH, "--filter=blob:none", "--sparse", REPO, UPSTREAM], { stdio: "inherit" });
  execFileSync("git", ["-C", UPSTREAM, "sparse-checkout", "set", "--skip-checks", "manual", "themes", "docs", "LICENSE", "README.md"], { stdio: "inherit" });
}

function pull() {
  const before = git("rev-parse", "HEAD");
  execFileSync("git", ["-C", UPSTREAM, "fetch", "--depth", "1", "origin", BRANCH], { stdio: "inherit" });
  execFileSync("git", ["-C", UPSTREAM, "reset", "--hard", `origin/${BRANCH}`], { stdio: "pipe" });
  const after = git("rev-parse", "HEAD");
  return { before, after, moved: before !== after };
}

const chapters = () =>
  fs.readdirSync(MANUAL).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();

const hashes = () =>
  Object.fromEntries(chapters().map((f) => [f, sha(fs.readFileSync(path.join(MANUAL, f), "utf8"))]));

function loadState() {
  if (!fs.existsSync(STATE)) return { upstreamRef: null, syncedAt: null, files: {} };
  return JSON.parse(fs.readFileSync(STATE, "utf8"));
}

function saveState(ref, files) {
  fs.writeFileSync(STATE, JSON.stringify({ upstreamRef: ref, syncedAt: new Date().toISOString(), files }, null, 2) + "\n");
}

ensureClone();
const state = loadState();

if (has("--accept")) {
  const ref = git("rev-parse", "HEAD");
  saveState(ref, hashes());
  console.log(`\n  ${C.g}已记录当前上游状态为基准${C.x}  ${ref.slice(0, 8)}\n`);
  process.exit(0);
}

const { before, after, moved } = pull();
const now = hashes();
const old = state.files || {};

const added = Object.keys(now).filter((f) => !(f in old));
const removed = Object.keys(old).filter((f) => !(f in now));
const changed = Object.keys(now).filter((f) => f in old && old[f] !== now[f]);
const missingZh = Object.keys(now).filter((f) => !fs.existsSync(path.join(CONTENT, f)));

console.log(`\n  ${C.b}上游${C.x} ${REPO.replace("https://github.com/", "")} @ ${BRANCH}`);
console.log(`  ${C.dim}${before.slice(0, 8)} → ${after.slice(0, 8)}${moved ? "" : "（无变化）"}${C.x}`);
if (!state.upstreamRef) console.log(`  ${C.y}尚无同步基准${C.x} —— 先跑 ${C.c}npm run sync -- --accept${C.x} 记录当前状态`);

const list = (label, arr, color) => {
  if (!arr.length) return;
  console.log(`\n  ${color}${label}${C.x} (${arr.length})`);
  for (const f of arr) console.log(`    ${f}`);
};

list("新增章节 —— 需要新翻译", added, C.g);
list("原文有改动 —— 需要复核译文", changed, C.y);
list("上游已删除 —— 可移除 content/ 下对应文件", removed, C.r);
list("尚未翻译", missingZh, C.c);

if (has("--diff") && changed.length && state.upstreamRef) {
  for (const f of changed) {
    console.log(`\n${C.b}──── diff: ${f} ────${C.x}`);
    try {
      console.log(execFileSync("git", ["-C", UPSTREAM, "diff", state.upstreamRef, "HEAD", "--", `manual/${f}`], { encoding: "utf8" }));
    } catch { console.log("  (无法生成 diff：浅克隆缺少历史，请对照原文人工复核)"); }
  }
}

if (!added.length && !changed.length && !removed.length && !missingZh.length) {
  console.log(`\n  ${C.g}译文与上游一致，无需处理。${C.x}`);
} else {
  console.log(`\n  处理完这些章节后，运行 ${C.c}npm run sync -- --accept${C.x} 更新基准，再 ${C.c}npm run build${C.x}。`);
}
console.log();
