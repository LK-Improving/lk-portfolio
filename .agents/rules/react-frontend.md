# React 前端规则

在修改 `src/app/`、`src/components/` 或 `src/i18n/` 下的页面、组件、样式、主题或双语词典时读取本规则。

## 项目约定

- React 框架与构建方式：Next.js 15 App Router（静态预渲染）+ React 19 + TypeScript (`strict: true`) + `pnpm`。
- 页面/路由目录：`src/app/`；组件目录：`src/components/`；双语数据与类型目录：`src/i18n/dictionary.ts`；无独立 HTTP 请求层。
- 状态、样式与组件库：Tailwind CSS v4（`src/app/globals.css` CSS 变量令牌 + `@custom-variant dark`）、`next-themes`（默认 `dark`）、`framer-motion`、`lucide-react`、`three`。
- 字体约束：保持 `src/app/globals.css` 中的本机系统无衬线字体栈，禁止引入 `next/font/google` 导致离线/受限网络构建失败。

## 分层与实现约束

- **Server / Client 边界**：`src/app/layout.tsx` 与 `src/app/page.tsx` 保持 Server Component；仅在需要 Hooks、Context、浏览器 API、Framer Motion 或 Three.js 时在组件文件顶部声明 `"use client"`。
- **双语文案唯一来源**：禁止在组件内硬编码业务可见文本；新增文案必须同步更新 `src/i18n/dictionary.ts` 的 `Dictionary` 接口及 `zh` / `en` 两套词典，并通过 `useI18n()` 消费。
- **暗/亮色双适配**：背景、文字、边框优先使用 `var(--bg)`、`var(--bg-elevated)`、`var(--bg-subtle)`、`var(--fg)`、`var(--fg-muted)`、`var(--fg-subtle)`、`var(--border)`、`var(--border-strong)`；避免只适配暗色的硬编码颜色。读取 `resolvedTheme` 渲染差异 UI 时需配合 `mounted` 状态避免 Hydration Warning。
- **视觉克制**：避免大卡片内嵌套多层带边框小卡片（“盒子套盒子”）；主 CTA 保持高对比单色胶囊风格；移动端优先单列堆叠，不出现横向滚动条。
- **WebGL / Canvas 生命周期**：
  - `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))` 限制高分屏开销。
  - `new THREE.WebGLRenderer(...)` 必须包裹 `try / catch` 并提供静态降级 UI。
  - `useEffect` cleanup 必须完整释放：`cancelAnimationFrame`、`ResizeObserver.disconnect()`、移除事件监听、`geometry.dispose()`、`material.dispose()`、`renderer.dispose()` 及移除 `renderer.domElement`。
- **动效与可访问性**：Framer Motion 优先仅对 `opacity` / `transform` 动画并使用 `viewport={{ once: true }}`；纯图标按钮必须提供随语言变化的 `aria-label`；装饰层添加 `aria-hidden="true"` 与 `pointer-events-none`；外部链接附带 `target="_blank" rel="noreferrer"`。

## 交付检查

- 中/英切换无缺失与溢出、暗/亮色对比度清晰、移动端（`375px`）无横向滚动条、Three.js 组件卸载无控制台报错。
- 验证命令见 `AGENTS.md`「常用命令」。
