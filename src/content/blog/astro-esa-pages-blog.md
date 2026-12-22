---
title: 零成本搭个人博客：Astro + 阿里云 ESA Pages 实战
description: 不用买服务器、不用维护 PHP 和数据库，用 Astro 把文章构建成静态 HTML，推到 GitHub 后由 ESA Pages 自动构建并分发，再绑定自己的域名。
pubDate: 2026-12-21T20:30:00+08:00
tags: [blog, astro, esa, tutorial]
featured: true
---

这篇文章记录我把个人博客搭起来的完整方案：**Astro + GitHub + 阿里云 ESA Pages + 自己的域名**。整套下来不需要云服务器，也不用管 PHP、MySQL 和系统补丁，对访问量不大的个人博客非常友好。

## 为什么不直接用 WordPress

WordPress 本身很成熟，但它是动态站点：每一次访问都要经过 PHP、数据库和一堆插件。放在配置很低的服务器上，平时没人还好，一旦访问量上来，CPU 和内存很容易被吃满，页面转圈甚至打不开；同时还要持续更新核心、主题和插件，服务器上的登录入口也多了一份被扫描的风险。

静态博客的思路完全不同：**文章在发布时就被构建成一个个 HTML 文件**，访客拿到的是现成页面，CDN 直接分发，没有数据库查询，也没有后台登录入口。

## 方案概览

- **Astro**：生成纯静态页面，文章用 Markdown 书写；
- **GitHub**：存放源码和文章，push 后触发自动构建；
- **阿里云 ESA Pages**：连接 GitHub 仓库，自动安装依赖、构建并发布到边缘节点，自带免费 HTTPS 证书；
- **域名**：在阿里云注册的 `chm666.top`，用 `www.chm666.top` 作为主域，根域做 301 跳转。

## 本地初始化项目

环境只需要较新的 Node.js（我用的是 Node 22）。可以用官方脚手架，也可以手动建一个最小项目：

```bash
npm create astro@latest blog
cd blog
npm install
npm run dev      # 本地预览
npm run build    # 构建到 dist/
```

Astro 默认把构建产物输出到 `dist/`，所以在 ESA Pages 里对应的配置是：

- 安装命令：`npm install`（或留空让平台自动识别）
- 构建命令：`npm run build`
- 静态产物目录：`dist`
- Node 版本：选择 22

文章放在 `src/content/blog/` 下，每篇 Markdown 顶部用 frontmatter 写标题、日期、标签和摘要。

## 接入 ESA Pages

1. 把项目推到一个 GitHub 仓库（例如 `blog`）；
2. 打开 ESA 控制台，进入「边缘计算和 AI → 函数和 Pages」，创建 Pages 项目并导入该仓库；
3. 填好上面的构建配置，点击开始部署，等待首次构建完成；
4. 部署成功后平台会给一个带 token 的临时测试域名（测试域名的 token 有时效，只用于预览）；
5. 在项目的域名设置里绑定 `www.example.com`，按提示到云解析添加对应的 CNAME 记录；
6. 在证书管理里申请免费证书并开启「强制 HTTPS」，HTTP 会自动 301 到 HTTPS。

## 根域跳转到 www

我希望主域统一是 `www.chm666.top`，这样 canonical、sitemap 和统计都只认一个地址，避免根域和 www 被当成两个重复站点。

做法是：

- 给 Pages 项目同时绑定 `www.chm666.top` 和根域 `chm666.top`（ESA 官方 FAQ 里根域可以用 `@.example.com` 这种形式填写，具体以控制台提示为准）；
- 在 ESA 的跳转 / 路由规则里，把根域请求 **301 永久重定向** 到 `https://www.chm666.top`；
- 到阿里云云解析确认 `@` 记录和 `www` 的 CNAME 都按 ESA 给出的值配置好。

> 注意：CNAME 接入方式下，每个域名的 CNAME 值是 ESA 单独分配的，子域和根域的值并不通用，不要照抄别人的地址，一切以自己控制台显示为准。

## 免费额度和备案问题

ESA 免费版对个人博客足够：每月有固定 Credits，应用数量、构建时长都有明确额度，**额度用尽通常是停止服务而不是自动转成按量扣费**，但具体数字和规则请以阿里云官方计费文档为准。免费版每个阿里云账号只能创建并绑定一个 ESA 站点（zone），不过**同一个站点下可以创建多个 Pages 项目、绑定不同子域**，所以我的续火花官网和这个博客可以共存。

还有一个关键点是 **ICP 备案**：

- 域名没有备案时，ESA 只能使用「全球（不包含中国内地）」的加速区域，大陆访客会调度到香港等境外节点，延迟通常在几十到几百毫秒；
- 如果希望大陆访问走内地节点、达到秒开，需要给域名完成 ICP 备案；
- 备案与否不影响页面本身的功能和样式，只影响接入区域和速度。

## SEO 细节

静态博客很容易把 SEO 基础一次做齐：

- 每个页面输出自引用的 `<link rel="canonical">`，统一指向 `www` 主域；
- 生成 `sitemap-index.xml` 和 `rss.xml`；
- 写好 `description`、Open Graph 和 Twitter 卡片标签；
- 文章页使用语义化标签和 JSON-LD 结构化数据。

完成之后，日常写作就只剩「写 Markdown → `git push`」两步，ESA 会自动重新构建发布。对我这种不想维护服务器的人来说，这是目前最省心的方案。
