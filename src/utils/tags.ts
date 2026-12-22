// 标签使用英文 slug 出现在 URL（避免中文编码），这里映射成页面显示的中文名。
// 没在表里的标签会直接显示 slug 本身。
export const TAG_LABELS: Record<string, string> = {
  essay: '随笔',
  blog: '博客',
  astro: 'Astro',
  esa: 'ESA',
  tutorial: '教程',
  project: '项目',
  android: '安卓',
  windows: 'Windows',
  opensource: '开源',
  domain: '域名',
  network: '网络',
  dns: 'DNS',
  ui: '界面',
  dev: '开发',
  hardware: '硬件',
};

export function tagLabel(slug: string): string {
  return TAG_LABELS[slug] ?? slug;
}
