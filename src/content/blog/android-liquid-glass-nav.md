---
title: 不依赖 Compose，用原生 View 手写液态玻璃导航栏
description: 在 Android 上用胶囊底栏、AGSL 着色器模糊折射、液滴指示器和按压形变，做一个液态玻璃风格的底部导航，并在低版本上优雅降级。
pubDate: 2026-12-19T20:00:00+08:00
tags: [android, ui, dev]
---

> 这是一篇**技术预研 / 设计笔记**，记录我计划在 dy-xuhuohua 后续版本里加入的导航栏方案，最终实现以仓库代码为准。

我想给安卓端做一个偏「液态玻璃」风格的底部导航：胶囊造型、背景模糊带一点折射、切换时有液滴滑动回弹的效果。项目目前是**纯 Android 原生 View** 技术栈，不打算引入 Jetpack Compose 或第三方 MIUIX 库，所以整套效果都要用自定义 View 和系统 API 自己实现。

## 目标效果拆解

- 悬浮的**胶囊形底栏**，带圆角、描边和柔和阴影；
- 背景实时模糊，并带轻微的**折射 / 边缘高光 / 色散**；
- 选中项有一个类似**液滴**的指示器，在 item 之间滑动时带拉伸和回弹；
- 按下图标时有缩放、形变和涟漪反馈；
- 正确处理**手势导航条**的安全区（WindowInsets）；
- 设置里提供开关：开启是液态玻璃，关闭则回退到接近 HyperOS / MIUIX 的普通样式。

## 模糊与折射：分版本处理

Android 13（API 33）及以上支持 `RuntimeShader` + AGSL，可以把背景作为着色器输入，在 GPU 上做高斯模糊、轻微位移折射和边缘高光，效果最接近想要的玻璃质感：

```kotlin
// 思路示意：把 RenderEffect 挂到导航栏背景上
val shader = RuntimeShader(agslCode)
shader.setInputShader("content", backgroundShader)
navBackground.setRenderEffect(
    RenderEffect.createRuntimeShaderEffect(shader, "content")
)
```

低版本没有 AGSL，就走**降级方案**：

- 优先用 `RenderEffect.createBlurEffect`（API 31+）做普通磨砂；
- 更低版本直接使用半透明纯色 + 顶部高光描边，保证层次和可读性，不强行模拟实时折射。

## 液滴指示器

指示器本质是一个自定义 Drawable / View，关键在动画曲线：

- 用 `ValueAnimator` 或 Spring 物理动画驱动指示器中心的 x 坐标；
- 滑动过程中根据速度对胶囊做横向拉伸（scaleX），到达目标后回弹（overshoot）；
- 图标和文字颜色用 `ArgbEvaluator` 同步过渡；
- 点击时对被按 item 做一次 `scaleY/scaleX` 的按压形变，松手回弹。

## 安全区与布局

底部导航不能遮挡手势导航条：

- 通过 `setOnApplyWindowInsetsListener` 读取 `navigationBars` 的 bottom inset；
- 给导航栏容器增加对应 `paddingBottom`；
- 内容区域也要消费同样的 inset，避免最后一屏被底栏盖住。

## 开关与回退

设置项用一个简单的布尔值控制：

- 开：加载液态玻璃导航组件（含着色器 / 动画）；
- 关：inflate 普通的 HyperOS / MIUIX 风格底栏，关闭实时模糊与液滴动画，保证老机型流畅和风格统一。

## 参考与许可

视觉和交互参考了 SukiSU-Nova 这类采用 GPL-3.0 的开源项目。由于 dy-xuhuohua 本身也是 GPL-3.0，参考其思路时会遵守对应许可证，具体代码独立实现并保留必要的版权声明，不直接照搬。

等这部分真正落地后，我会再写一篇带完整代码和踩坑记录的实现文章。
