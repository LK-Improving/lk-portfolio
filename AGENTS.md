# lk-portfolio 项目代理规则

## 项目事实

- 技术栈：Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 (`@tailwindcss/postcss`) + `next-themes` + `three` (WebGL/GLSL) + `framer-motion` + `lucide-react`，包管理器为 `pnpm`。
- 入口与主要目录：根布局 `src/app/layout.tsx`、首页入口 `src/app/page.tsx`、全局令牌 `src/app/globals.css`、UI 与 3D 组件 `src/components/`、双语词典 `src/i18n/dictionary.ts`。

## 常用命令

- 安装依赖：`pnpm install`
- 本地启动：`pnpm dev`
- 构建：`pnpm build`
- 类型检查：`npx tsc --noEmit`
- Lint：`pnpm lint`

## 最小上下文

- 先读取目标文件、直接调用处、关联样式（`src/app/globals.css`）、词典（`src/i18n/dictionary.ts`）与对应规则。
- 跨模块、路由、主题令牌、i18n 契约或架构变更前读取 `.agents/repowiki.md`。
- 保留现有未提交改动，只修改任务范围内文件。

## 规则路由

- 修改 `src/app/**/*.tsx`、`src/app/**/*.css`、`src/components/**/*.tsx` 或 `src/i18n/**/*.ts` 时：读取 `.agents/rules/react-frontend.md`。

## 交付与验证

- 审查本次差异的范围、中/英双语完整性、暗/亮色可读性与移动端（`375px`）溢出风险。
- 小改动先运行类型检查；涉及页面、路由、样式构建或配置改动时运行构建。
- 最终说明变更、实际验证和未验证风险。
