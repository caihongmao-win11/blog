// 全站站点信息与导航配置：以后改博客名、简介、社交链接，基本只需要改这个文件。

export const SITE = {
  title: '彩虹猫-win11的博客',
  author: '彩虹猫-win11',
  // Hero 大标题里高亮显示的短称呼
  shortName: '彩虹猫-win11',
  description: '记录代码、网络与折腾日常。',
  url: 'https://www.chm666.top',
  startYear: 2026,
  locale: 'zh-CN',
} as const;

export type IconName =
  | 'home'
  | 'pen'
  | 'bolt'
  | 'archive'
  | 'tag'
  | 'link'
  | 'user'
  | 'github'
  | 'rss'
  | 'mail'
  | 'bilibili'
  | 'qq'
  | 'arrow';

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
  external?: boolean;
}

// 侧边栏主导航
export const NAV: NavItem[] = [
  { label: '首页', href: '/', icon: 'home' },
  { label: '文章', href: '/blog/', icon: 'pen' },
  { label: '归档', href: '/archive/', icon: 'archive' },
  { label: '标签', href: '/tags/', icon: 'tag' },
  { label: '友链', href: '/friends/', icon: 'link' },
  { label: '关于', href: '/about/', icon: 'user' },
];

// 侧边栏社交按钮：只放当前真实可用的链接；其余拿到地址后取消注释即可。
export const SOCIAL: NavItem[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/caihongmao-win11',
    icon: 'github',
    external: true,
  },
  {
    label: 'QQ',
    href: 'https://wpa.qq.com/msgrd?v=3&uin=40074650&site=qq&menu=yes',
    icon: 'qq',
    external: true,
  },
  { label: 'RSS', href: '/rss.xml', icon: 'rss' },
  // { label: '哔哩哔哩', href: 'https://space.bilibili.com/你的ID', icon: 'bilibili', external: true },
  // { label: '邮箱', href: 'mailto:you@example.com', icon: 'mail' },
];

// 首页右侧 Now 状态卡片
export const NOW = {
  status: '进行中',
  title: '正在搭建这个博客',
  rows: [
    { k: '折腾', v: 'Astro、ESA Pages 与域名' },
    { k: '记录', v: '开发笔记、网络与生活碎片' },
    { k: '坐标', v: '中国' },
  ],
  updated: '2026.12',
} as const;

// 友链页初始内容（先放自己的站点，后续可加朋友的博客）
export const FRIENDS: { name: string; desc: string; href: string }[] = [
  {
    name: '续火花助手官网',
    desc: 'dy-xuhuohua · 抖音续火花助手（Android / Windows）',
    href: 'https://dy-xuhuohua.chm666.top/',
  },
  {
    name: 'GitHub 主页',
    desc: 'caihongmao-win11 · 开源项目与代码',
    href: 'https://github.com/caihongmao-win11',
  },
];
