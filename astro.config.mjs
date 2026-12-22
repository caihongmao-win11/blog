// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式主域为 www.chm666.top；根域 chm666.top 在 DNS / ESA 层做 301 跳转到 www。
// canonical、sitemap、RSS 都会基于这个 site 地址生成。
export default defineConfig({
  site: 'https://www.chm666.top',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
