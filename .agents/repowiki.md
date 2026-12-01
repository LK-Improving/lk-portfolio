# lk-portfolio 架构 Wiki

## 1. 项目定位与运行时

- **项目定位**：`LK.PORTFOLIO` 个人作品集站点（前端工程师 · AI 应用开发者），采用 Linear / Vercel 极简空间极客风格。
- **运行时与构建**：Next.js 15 App Router 静态预渲染站点，React 19 + TypeScript (`strict: true`)，Tailwind CSS v4 (`@tailwindcss/postcss`)，包管理器 `pnpm`。
- **核心客户端依赖**：`next-themes`（`attribute="class"`，默认 `dark`）、`three`（自定义 GLSL 着色器 3D 交互画布）、`framer-motion`（滚动与入场动效）、`lucide-react`（图标）。
- **外部依赖边界**：使用本机系统无衬线字体栈，构建期不拉取外部字体；无后端服务依赖。

## 2. 源码分层

```text
src/
├── app/                     # App Router 入口（Server Component 布局、首页与动态详情路由）
│   ├── globals.css          # Tailwind v4 入口 + :root / .dark 设计变量 + 通用样式类
│   ├── layout.tsx           # 根布局（Metadata + Providers 挂载）
│   ├── page.tsx             # 首页区块组合入口
│   └── projects/[id]/page.tsx # 项目详情静态预渲染动态路由（generateStaticParams）
├── components/              # 客户端交互组件与页面区块（"use client"）
│   ├── providers.tsx        # ThemeProvider + I18nProvider（默认 zh，持久化 localStorage）
│   ├── navbar.tsx           # 顶部导航、中/英切换、暗/亮色切换、移动端抽屉
│   ├── hero.tsx             # 开放式 Hero、状态微标、CTA 与复制邮箱
│   ├── hero-canvas.tsx      # Three.js TorusKnot Fresnel GLSL 雕塑 + 鼠标拖拽 + FPS HUD
│   ├── projects-section.tsx # 非对称「1 大 + 2 小」精选项目区（点击进入详情页）
│   ├── project-previews.tsx # 项目卡片内嵌视觉预览（数字孪生/VideoFlow/Text-to-SQL）
│   ├── project-detail-view.tsx # 项目详情视图（指标条、架构/分层/进度三标签切换、上下项目导航）
│   ├── digital-twin-stage.tsx  # Cesium + Three.js TwinViewer 双引擎视角与图层交互演示台
│   ├── playground-section.tsx # 创意实验室（含 Canvas 3D 斐波那契粒子球 + Fresnel 实验卡）
│   ├── capabilities-blog-section.tsx # 2×2 细线工程能力网格 + 近期技术博客列表
│   └── footer.tsx           # 极简页脚
└── i18n/
    └── dictionary.ts        # 强类型中/英双语词典（Locale / Dictionary / 项目详情与文章数据唯一来源）
```

依赖方向：`src/app/` → `src/components/` → `src/i18n/dictionary.ts`。

## 3. 模块、页面与路由

| 模块或路径 | 文件/目录 | 职责 |
| --- | --- | --- |
| 根布局与全局样式 | `src/app/layout.tsx`, `src/app/globals.css` | HTML 根属性、主题变量、暗色变体（`@custom-variant dark`）与 Providers 包裹 |
| 首页 `/` | `src/app/page.tsx` | 组合 Navbar、Hero、Projects、Playground、Capabilities/Blog、Footer |
| 项目详情 `/projects/[id]` | `src/app/projects/[id]/page.tsx`, `src/components/project-detail-view.tsx`, `src/components/digital-twin-stage.tsx` | 静态预渲染项目详情页、双引擎交互演示台、核心架构/源码分层/开发进度标签切换 |
| 主题与国际化上下文 | `src/components/providers.tsx`, `src/i18n/dictionary.ts` | 提供 `useI18n()` 与 `next-themes` 上下文，默认中文（`zh`）与暗色（`dark`） |
| 3D 交互展示 | `src/components/hero-canvas.tsx`, `src/components/playground-section.tsx` | Three.js WebGL/GLSL 实时渲染与 HTML5 Canvas 粒子星云 |
| 业务展示区块 | `src/components/projects-section.tsx`, `src/components/project-previews.tsx`, `src/components/capabilities-blog-section.tsx` | 精选项目、内嵌预览、2×2 工程能力与近期博客列表 |

## 4. 数据、接口与鉴权

- 纯静态站点，无后端 API、无数据库、无鉴权逻辑。
- 业务文案、项目列表、实验列表、工程能力与博客条目均静态托管于 `src/i18n/dictionary.ts`。
- 浏览器端仅使用 `localStorage`（键名 `lk-portfolio-locale` 及 `next-themes` 主题键）与 `navigator.clipboard`（复制邮箱）。

## 5. 异步、流式与第三方边界

- 无 SSE、WebSocket、任务队列或外部 API 调用。
- 仅包含静态外链（GitHub、`mailto:`、博客锚点）。

## 6. 已知风险与待确认

- 待确认：真实 GitHub 仓库地址、博客外部域名、项目真实截图/详情页链接（当前为占位值）。
- 编码约束（字体、WebGL 资源释放、水合一致性等）见 `.agents/rules/react-frontend.md`。
