// 章节分组：把 51 章按主题归类，侧边栏据此渲染。
// key 为上游文件名的序号，顺序即手册顺序。
export const SECTIONS = [
  { id: "start",   label: "入门",        range: [1, 3] },
  { id: "daily",   label: "日常使用",    range: [4, 13] },
  { id: "cli",     label: "命令行与开发", range: [14, 21] },
  { id: "apps",    label: "应用",        range: [22, 29] },
  { id: "config",  label: "系统配置",    range: [30, 42] },
  { id: "advanced",label: "进阶与排障",  range: [43, 51] },
];

export function sectionOf(num) {
  return SECTIONS.find((s) => num >= s.range[0] && num <= s.range[1]) ?? SECTIONS.at(-1);
}
