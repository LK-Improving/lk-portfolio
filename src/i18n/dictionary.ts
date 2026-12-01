export type Locale = "zh" | "en";

export interface ProjectMetric {
  label: string;
  value: string;
  hint?: string;
}

export interface ProjectArchitectureHighlight {
  id: string;
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
}

export interface ProjectLayerItem {
  name: string;
  path: string;
  role: string;
}

export interface ProjectRoadmapItem {
  title: string;
  detail: string;
  done: boolean;
}

export interface ProjectDetail {
  overview: string;
  role: string;
  timeline: string;
  stageLabel: string;
  metrics: ProjectMetric[];
  highlights: ProjectArchitectureHighlight[];
  layers: ProjectLayerItem[];
  roadmap: ProjectRoadmapItem[];
  techStack: {
    group: string;
    items: string[];
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  statusTone: "active" | "concept";
  tags: string[];
  featured?: boolean;
  previewType: "digital-twin" | "videoflow" | "text-to-sql";
  href: string;
  detail: ProjectDetail;
}

export interface PlaygroundItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  previewType: "particles" | "shader-character";
  href: string;
}

export interface CapabilityItem {
  id: string;
  icon: "frontend" | "ai" | "motion" | "graphics";
  title: string;
  description: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  tag: string;
  href: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    projects: string;
    playground: string;
    about: string;
    blog: string;
    langToggle: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaProjects: string;
    ctaAbout: string;
    ctaCopyEmail: string;
    ctaCopied: string;
    canvasHint: string;
  };
  sections: {
    projectsTitle: string;
    projectsSubtitle: string;
    projectsViewAll: string;
    projectViewDetail: string;
    playgroundTitle: string;
    playgroundSubtitle: string;
    playgroundEnter: string;
    capabilitiesTitle: string;
    capabilitiesSubtitle: string;
    blogTitle: string;
    blogSubtitle: string;
    blogVisit: string;
  };
  projectDetailUi: {
    backToProjects: string;
    inProgressNotice: string;
    conceptNotice: string;
    roleLabel: string;
    timelineLabel: string;
    tabArchitecture: string;
    tabMonorepo: string;
    tabRoadmap: string;
    roadmapDone: string;
    roadmapNext: string;
    techStackTitle: string;
    nextProject: string;
    prevProject: string;
    stageModeFusion: string;
    stageModeCesium: string;
    stageModeThree: string;
    stageToggleEnu: string;
    stageToggleIot: string;
    stageToggleLod: string;
    stageHint: string;
  };
  projects: ProjectItem[];
  playground: PlaygroundItem[];
  capabilities: CapabilityItem[];
  blogPosts: BlogPost[];
  footer: {
    github: string;
    email: string;
    blog: string;
    copyright: string;
  };
}

export const dictionary: Record<Locale, Dictionary> = {
  zh: {
    meta: {
      title: "LK.PORTFOLIO — 前端工程师 · AI 应用开发者",
      description: "专注前端工程化、AI 应用开发、复杂交互与 3D 可视化，探索技术与创意的更多可能。",
    },
    nav: {
      home: "首页",
      projects: "项目",
      playground: "实验室",
      about: "能力",
      blog: "博客",
      langToggle: "EN",
      themeLight: "切换浅色模式",
      themeDark: "切换深色模式",
    },
    hero: {
      badge: "探索 AI 与 3D Web",
      titleLine1: "前端工程师 ·",
      titleLine2: "AI 应用开发者",
      subtitle: "专注前端工程化、AI 应用开发、复杂交互与 3D 可视化，用工程精度与空间美学构建下一代 Web 产品。",
      ctaProjects: "查看项目",
      ctaAbout: "工程能力",
      ctaCopyEmail: "复制邮箱",
      ctaCopied: "已复制邮箱",
      canvasHint: "拖拽旋转 · 实时渲染",
    },
    sections: {
      projectsTitle: "精选项目",
      projectsSubtitle: "从数字孪生、AI 视频工作流到自然语言数据智能，探索更高效的产品体验。",
      projectsViewAll: "查看全部项目",
      projectViewDetail: "查看项目详情",
      playgroundTitle: "创意实验室",
      playgroundSubtitle: "Three.js、GLSL Shader 与交互动效的技术实验场。",
      playgroundEnter: "进入实验室",
      capabilitiesTitle: "工程能力",
      capabilitiesSubtitle: "多领域技术积累与完整产品交付实践。",
      blogTitle: "技术博客",
      blogSubtitle: "记录架构思考、AI 工程实践与图形学笔记。",
      blogVisit: "访问博客",
    },
    projectDetailUi: {
      backToProjects: "返回精选项目",
      inProgressNotice: "该项目目前处于持续开发与迭代阶段，以下内容严格基于当前仓库已落地能力与真实路线图。",
      conceptNotice: "该项目目前处于架构设计与原型验证阶段，后续将逐步补充在线演示与开源仓库。",
      roleLabel: "负责角色",
      timelineLabel: "当前阶段",
      tabArchitecture: "核心架构",
      tabMonorepo: "源码分层",
      tabRoadmap: "开发进度",
      roadmapDone: "已落地",
      roadmapNext: "开发中 / 规划中",
      techStackTitle: "技术栈全景",
      nextProject: "下一个项目",
      prevProject: "上一个项目",
      stageModeFusion: "双引擎融合",
      stageModeCesium: "Cesium 宏观 GIS",
      stageModeThree: "Three.js 微观模型",
      stageToggleEnu: "ENU 坐标映射",
      stageToggleIot: "IoT 遥测流",
      stageToggleLod: "LOD 分频调度",
      stageHint: "交互演示：切换渲染引擎视角与图层开关，预览 TwinViewer 融合机制",
    },
    projects: [
      {
        id: "digital-twin",
        title: "企业级数字孪生低代码平台",
        subtitle: "Cesium + Three.js 双引擎空间编排底座",
        description:
          "Cesium（宏观 GIS / 3D Tiles）与 Three.js（微观精细模型 / PBR）双引擎融合的数字孪生低代码平台，支持拖拽编排三维大屏、IoT 设备实时遥测、Worker 脚本沙箱与版本发布。",
        status: "开发中",
        statusTone: "active",
        tags: ["Vue 3", "Cesium", "Three.js", "NestJS", "TypeScript"],
        featured: true,
        previewType: "digital-twin",
        href: "/projects/digital-twin",
        detail: {
          overview:
            "面向智慧园区与工业数字孪生场景，采用 pnpm Monorepo（2 个应用 + 6 个核心中台包）构建的一体化低代码平台。通过三栏可视化编排器即可完成三维场景搭建、数据源映射、MQTT/Socket.IO 实时遥测绑定与公开大屏发布，并配套完整的单测、Playwright E2E 与 CI 质量门禁。",
          role: "全栈架构与核心引擎开发",
          timeline: "持续迭代中（核心闭环已跑通）",
          stageLabel: "TwinViewer 双引擎交互拓扑",
          metrics: [
            { label: "Monorepo 规模", value: "2 Apps · 6 Pkgs", hint: "pnpm workspace 源码直连 + 共享契约" },
            { label: "低代码组件", value: "17 Widgets", hint: "内置注册表 + 吸附与八向缩放布局中台" },
            { label: "自动化验证", value: "149 单测 · 16 E2E", hint: "Playwright 覆盖编辑器/沙箱/发布链路" },
            { label: "后端接口契约", value: "12 模块 · 54 路径", hint: "NestJS 单网关 + OpenAPI 3.0 契约校验" },
          ],
          highlights: [
            {
              id: "dual-engine",
              title: "Cesium + Three.js 双引擎融合（TwinViewer）",
              badge: "Rendering Kernel",
              summary:
                "以经纬高锚点建立 ENU 局部坐标系，每帧通过 CameraSync 将 Cesium 相机位置与透视视锥体映射至 Three.js 相机，实现宏观地理与微观 PBR 模型的无缝叠加。",
              bullets: [
                "Three 渲染器开启 alpha 且 pointer-events: none，指针事件统一落至容器层",
                "统一 Picker 策略：Three raycaster 优先命中，未命中自动回退 Cesium scene.pick",
                "TwinViewer 自主维护渲染循环，LOD 按 200ms、相机同步事件按 100ms 分频调度",
              ],
            },
            {
              id: "lowcode-sandbox",
              title: "三栏低代码编排与 Worker 脚本沙箱",
              badge: "Builder & Sandbox",
              summary:
                "内置三栏编排编辑器（属性 / 数据 / 事件 / 样式面板与撤销重做），并独立沉淀布局中台、组件注册表与基于 Web Worker 的安全脚本执行沙箱。",
              bullets: [
                "布局中台提供纯函数坐标换算、磁吸对齐与八向缩放，与 Vue 适配层解耦",
                "data-processor 通过 Worker 隔离与能力白名单运行自定义转换脚本，内置超时熔断",
                "集成 CodeMirror 6 脚本编辑器，支持大屏发布、版本回滚与只读令牌公开访问",
              ],
            },
            {
              id: "iot-security",
              title: "IoT 实时遥测与工程化质量门禁",
              badge: "Realtime & DevOps",
              summary:
                "打通 Mosquitto MQTT 摄取、告警规则评估到 Socket.IO 租户隔离推送的实时链路，并以严格契约和自动化流水线保障交付稳定性。",
              bullets: [
                "Cesium Ion 令牌仅存服务端，前端通过短期签名 endpoint 加载影像，杜绝密钥泄漏",
                "JWT 双 Token（access 15m / refresh 7d）无感续期 + 大文件 5MB 分片/MD5 秒传",
                "CI 集成 typecheck、ESLint/Stylelint/cspell、产物体积棘轮与数据库迁移漂移检查",
              ],
            },
          ],
          layers: [
            { name: "@dt/rendering-engine", path: "packages/rendering-engine", role: "双引擎渲染内核（TwinViewer / CameraSync / ENU 坐标转换 / LOD / 统一拾取）" },
            { name: "@dt/widgets", path: "packages/widgets", role: "低代码组件库（17 个内置组件 + WidgetRenderer + 组件注册表）" },
            { name: "@dt/layout-engine", path: "packages/layout-engine", role: "布局中台（纯函数坐标换算 / 磁吸对齐 / 八向缩放 + Vue 适配层）" },
            { name: "@dt/data-processor", path: "packages/data-processor", role: "数据中台（Worker 脚本沙箱 / 守卫协议 / 能力白名单分发）" },
            { name: "@dt/shared-types", path: "packages/shared-types", role: "前后端共享 TypeScript 契约（ApiResponse / DTO / 错误码分段 / 枚举）" },
            { name: "@dt/builder & widget-server", path: "apps/frontend & apps/backend", role: "Vue 3 编辑器与预览大屏 + NestJS 12 模块单网关服务（TimescaleDB / Redis / MQTT）" },
          ],
          roadmap: [
            { title: "双引擎渲染内核与三栏低代码编辑器", detail: "TwinViewer、17 内置组件、属性/数据/事件面板、撤销重做与公开大屏发布已闭环。", done: true },
            { title: "Worker 脚本沙箱与实时 IoT 遥测", detail: "MQTT 摄取、告警评估、Socket.IO 租户隔离推送及真浏览器沙箱 E2E 回归已通过。", done: true },
            { title: "Cesium Ion 短期签名代理与工程门禁", detail: "服务端签发短期 endpoint 实测出图，149 单测 + 16 E2E + CI 体积/迁移漂移门禁已上线。", done: true },
            { title: "OpenLayers 2D 地图融合与 Yjs 多人协同", detail: "已拍板纳入迭代规划，用于补齐二维底图切换与多人实时协同编排能力。", done: false },
            { title: "Cesium Ion 地形 / 3D Tiles 接入与协议扩展", detail: "扩展地形/3D Tiles endpoint 分派，补充 OPC-UA / Modbus 工业协议驱动。", done: false },
            { title: "渲染性能基线与高并发压测", detail: "补齐视锥剔除优化、Web Workers 并行计算与长时运行内存泄漏回归基线。", done: false },
          ],
          techStack: [
            { group: "前端与可视化", items: ["Vue 3.4", "TypeScript 5.5", "Vite 5", "Pinia", "TailwindCSS", "ECharts 5.5", "CodeMirror 6"] },
            { group: "三维与空间引擎", items: ["Cesium 1.121", "Three.js 0.168", "3D Tiles", "GLTF / PBR", "ENU 坐标映射"] },
            { group: "后端与实时通信", items: ["NestJS 10", "TypeORM", "PostgreSQL 15 / TimescaleDB", "Redis 7", "Socket.IO", "MQTT (Mosquitto)"] },
            { group: "工程化与测试", items: ["pnpm Monorepo", "Playwright E2E", "OpenAPI 3.0", "Docker Compose", "GitHub Actions CI"] },
          ],
        },
      },
      {
        id: "videoflow",
        title: "智剪 AI · VideoFlow",
        subtitle: "Agent 驱动的智能视频工作流",
        description: "基于多模态 AI Agent 的视频脚本生成、素材编排与时间轴剪辑平台，从灵感到成片一体化完成。",
        status: "开发中",
        statusTone: "active",
        tags: ["Next.js", "AI Agent", "Video", "TypeScript"],
        previewType: "videoflow",
        href: "/projects/videoflow",
        detail: {
          overview:
            "探索以多模态 Agent 重构传统非线性视频剪辑工作流：用户输入创意简报后，系统自动拆解分镜脚本、检索/生成素材、排布多轨时间轴并支持自然语言局部微调。",
          role: "前端架构与 Agent 交互设计",
          timeline: "原型与核心时间轴开发中",
          stageLabel: "多轨时间轴与 Agent 编排预览",
          metrics: [
            { label: "核心架构", value: "Next.js + Agent", hint: "流式工具调用驱动时间轴 JSON AST" },
            { label: "交互模式", value: "对话 + 轨道联动", hint: "自然语言指令与精准拖拽双向同步" },
          ],
          highlights: [
            {
              id: "timeline-ast",
              title: "声明式时间轴 AST 与 Agent 工具编排",
              badge: "AI Workflow",
              summary: "将视频轨道、转场与字幕抽象为强类型声明式结构，使 LLM 可通过受控 Tool Calling 精准增删改剪辑片段。",
              bullets: [
                "支持分镜脚本到多轨时间轴的一键结构化映射",
                "自然语言局部修改与手动拖拽操作共享统一撤销/重做栈",
              ],
            },
          ],
          layers: [
            { name: "Timeline Engine", path: "src/engine/timeline", role: "多轨时间轴状态机、磁吸与帧级时间换算" },
            { name: "Agent Orchestrator", path: "src/agent/tools", role: "脚本拆解、素材匹配与剪辑指令工具集" },
          ],
          roadmap: [
            { title: "声明式时间轴数据模型与基础轨道 UI", detail: "完成多轨布局、播放头同步与基础剪辑操作。", done: true },
            { title: "多模态 Agent 编排与云端渲染导出", detail: "接入流式工具调用与 FFmpeg/WebCodecs 导出管线。", done: false },
          ],
          techStack: [
            { group: "核心栈", items: ["Next.js", "React", "TypeScript", "AI Agent", "Tool Calling", "WebCodecs"] },
          ],
        },
      },
      {
        id: "text-to-sql",
        title: "Text-to-SQL Agent",
        subtitle: "自然语言数据查询与可视化",
        description: "通过自然语言理解业务问题，自动生成高精度 SQL 查询、校验执行并即时渲染多维交互图表。",
        status: "概念",
        statusTone: "concept",
        tags: ["React", "LLM", "SQL", "Data Viz"],
        previewType: "text-to-sql",
        href: "/projects/text-to-sql",
        detail: {
          overview:
            "面向业务分析人员的自然语言取数与可视化原型：通过 Schema 剪枝、只读 SQL 语法校验与执行报错自我纠错回路，降低 LLM 生成复杂聚合查询的幻觉率。",
          role: "独立设计与原型开发",
          timeline: "概念验证阶段",
          stageLabel: "SQL 生成与图表联动预览",
          metrics: [
            { label: "核心链路", value: "Schema → SQL → Viz", hint: "带只读校验与错误自修复回路" },
            { label: "安全边界", value: "Read-Only AST", hint: "拦截写操作与全表无限制扫描" },
          ],
          highlights: [
            {
              id: "sql-loop",
              title: "Schema 剪枝与自我纠错执行回路",
              badge: "LLM Reliability",
              summary: "结合语义检索筛选相关表结构，在执行前进行只读 AST 校验，遇到数据库报错时自动反馈上下文重试修正。",
              bullets: [
                "根据结果集字段类型自动推荐柱状图、折线图或明细表视图",
                "支持查看与手工微调生成的 SQL 语句，保证结果可审计",
              ],
            },
          ],
          layers: [
            { name: "Query Pipeline", path: "src/pipeline", role: "Schema 检索、Prompt 编排与只读 SQL 校验" },
            { name: "Viz Renderer", path: "src/components/viz", role: "查询结果自动类型推断与交互图表渲染" },
          ],
          roadmap: [
            { title: "核心交互原型与图表推荐逻辑", detail: "完成 SQL 代码面板与动态图表联动展示。", done: true },
            { title: "多数据源连接器与指标语义层", detail: "规划支持 PostgreSQL / DuckDB 连接与业务指标词典。", done: false },
          ],
          techStack: [
            { group: "核心栈", items: ["React", "TypeScript", "LLM", "SQL AST", "Data Viz"] },
          ],
        },
      },
    ],
    playground: [
      {
        id: "particles",
        title: "Three.js 粒子宇宙",
        description: "基于 GPU 粒子系统与鼠标力场交互的实时三维星云视觉实验。",
        tags: ["Three.js", "WebGL", "Interaction"],
        previewType: "particles",
        href: "#playground",
      },
      {
        id: "shader-character",
        title: "Shader / Blender 实验",
        description: "风格化 3D 角色材质着色、菲涅尔边缘光与自定义 GLSL 视觉探索。",
        tags: ["Blender", "GLSL", "Three.js"],
        previewType: "shader-character",
        href: "#playground",
      },
    ],
    capabilities: [
      {
        id: "frontend",
        icon: "frontend",
        title: "前端工程化",
        description: "现代 Web 架构设计、组件库沉淀与极致性能调优。",
        tags: ["React", "Next.js", "TypeScript"],
      },
      {
        id: "ai",
        icon: "ai",
        title: "AI 应用开发",
        description: "Agent 工作流编排、Tool Calling 与流式交互体验。",
        tags: ["LLM", "Agent", "Tool Calling"],
      },
      {
        id: "motion",
        icon: "motion",
        title: "交互与动效",
        description: "高帧率微交互、设计系统与丝滑的页面编排体验。",
        tags: ["Motion", "GSAP", "UI/UX"],
      },
      {
        id: "graphics",
        icon: "graphics",
        title: "3D 与图形技术",
        description: "WebGL 实时渲染、着色器编程与三维可视化落地。",
        tags: ["Three.js", "GLSL", "Blender"],
      },
    ],
    blogPosts: [
      {
        id: "post-1",
        title: "Three.js 万级实例渲染在数字孪生场景中的性能优化实践",
        date: "2026.10",
        tag: "WebGL",
        href: "#blog",
      },
      {
        id: "post-2",
        title: "构建可控的 Text-to-SQL Agent：Schema 剪枝与自我纠错回路",
        date: "2026.08",
        tag: "AI Agent",
        href: "#blog",
      },
      {
        id: "post-3",
        title: "从零写一个丝滑的 GLSL 菲涅尔玻璃材质与线框混合 Shader",
        date: "2026.06",
        tag: "Shader",
        href: "#blog",
      },
    ],
    footer: {
      github: "GitHub",
      email: "lk@improving.dev",
      blog: "博客",
      copyright: "© 2026 LK. 保留所有权利。",
    },
  },
  en: {
    meta: {
      title: "LK.PORTFOLIO — Frontend Engineer · AI Application Developer",
      description:
        "Focused on frontend engineering, AI application development, interactive motion, and 3D web visualization.",
    },
    nav: {
      home: "Home",
      projects: "Projects",
      playground: "Playground",
      about: "Capabilities",
      blog: "Blog",
      langToggle: "中文",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
    },
    hero: {
      badge: "Building AI & 3D Web",
      titleLine1: "Frontend Engineer ·",
      titleLine2: "AI Application Developer",
      subtitle:
        "Focused on frontend engineering, AI applications, complex interactions, and 3D visualization—crafting next-generation web experiences with precision.",
      ctaProjects: "View Projects",
      ctaAbout: "Capabilities",
      ctaCopyEmail: "Copy Email",
      ctaCopied: "Email Copied",
      canvasHint: "Drag to orbit · Live WebGL",
    },
    sections: {
      projectsTitle: "Selected Projects",
      projectsSubtitle:
        "From digital twins and AI video workflows to natural-language data intelligence.",
      projectsViewAll: "All Projects",
      projectViewDetail: "View Case Study",
      playgroundTitle: "Creative Playground",
      playgroundSubtitle: "Experimental lab for Three.js, GLSL shaders, and interactive motion.",
      playgroundEnter: "Explore Lab",
      capabilitiesTitle: "Engineering Capabilities",
      capabilitiesSubtitle: "Cross-disciplinary craft from architecture to visual polish.",
      blogTitle: "Technical Blog",
      blogSubtitle: "Notes on architecture, AI engineering, and real-time graphics.",
      blogVisit: "Visit Blog",
    },
    projectDetailUi: {
      backToProjects: "Back to Projects",
      inProgressNotice:
        "Actively in development. All metrics, architecture notes, and milestones below reflect real implemented capabilities and current roadmap.",
      conceptNotice:
        "Currently in architecture design and prototyping stage. Live demos and repositories will follow.",
      roleLabel: "Role",
      timelineLabel: "Stage",
      tabArchitecture: "Architecture",
      tabMonorepo: "Workspace Layers",
      tabRoadmap: "Roadmap",
      roadmapDone: "Implemented",
      roadmapNext: "In Progress / Planned",
      techStackTitle: "Tech Stack",
      nextProject: "Next Project",
      prevProject: "Previous Project",
      stageModeFusion: "Dual-Engine Fusion",
      stageModeCesium: "Cesium Macro GIS",
      stageModeThree: "Three.js Micro 3D",
      stageToggleEnu: "ENU Projection",
      stageToggleIot: "IoT Telemetry",
      stageToggleLod: "LOD Scheduler",
      stageHint: "Interactive preview: switch engine views & layer toggles to inspect TwinViewer fusion",
    },
    projects: [
      {
        id: "digital-twin",
        title: "Enterprise Digital Twin Low-Code Platform",
        subtitle: "Cesium + Three.js Dual-Engine Spatial Builder",
        description:
          "A dual-engine digital twin low-code platform fusing Cesium (macro GIS / 3D Tiles) and Three.js (micro PBR models) with drag-and-drop dashboard composition, MQTT/Socket.IO telemetry, and a Worker script sandbox.",
        status: "In Progress",
        statusTone: "active",
        tags: ["Vue 3", "Cesium", "Three.js", "NestJS", "TypeScript"],
        featured: true,
        previewType: "digital-twin",
        href: "/projects/digital-twin",
        detail: {
          overview:
            "Built as a pnpm workspace monorepo (2 apps + 6 core packages) for smart-campus and industrial digital twins. Users compose 3D dashboards visually, bind live MQTT/Socket.IO device telemetry, run isolated Worker scripts, and publish versioned public screens backed by automated unit, E2E, and CI quality gates.",
          role: "Full-Stack Architecture & Rendering Kernel",
          timeline: "Active Development (Core Loop Complete)",
          stageLabel: "TwinViewer Dual-Engine Interactive Topology",
          metrics: [
            { label: "Monorepo Scale", value: "2 Apps · 6 Pkgs", hint: "pnpm workspace with shared TS contracts" },
            { label: "Widget System", value: "17 Widgets", hint: "Registry + snap & 8-handle layout engine" },
            { label: "Automated Tests", value: "149 Unit · 16 E2E", hint: "Playwright covers editor, sandbox & publish" },
            { label: "Backend Surface", value: "12 Mods · 54 APIs", hint: "NestJS modular gateway + OpenAPI 3.0 check" },
          ],
          highlights: [
            {
              id: "dual-engine",
              title: "Cesium + Three.js Dual-Engine Fusion (TwinViewer)",
              badge: "Rendering Kernel",
              summary:
                "Establishes a local ENU coordinate frame anchored by geo-coordinates and maps Cesium camera pose & perspective frustum into Three.js every frame for seamless macro-to-micro rendering.",
              bullets: [
                "Transparent Three.js overlay with pointer-events: none; container owns unified pointer dispatch",
                "Unified Picker prioritizes Three.js raycaster before falling back to Cesium scene.pick",
                "Dedicated TwinViewer rAF loop with throttled LOD (200ms) and camera sync events (100ms)",
              ],
            },
            {
              id: "lowcode-sandbox",
              title: "3-Pane Low-Code Builder & Worker Script Sandbox",
              badge: "Builder & Sandbox",
              summary:
                "Features a 3-pane visual editor (props/data/events/styles + undo/redo) backed by decoupled layout math, a 17-widget registry, and a Web Worker sandbox for safe user scripts.",
              bullets: [
                "Pure-function layout engine handles coordinate conversion, magnetic snapping, and 8-way resize",
                "Worker-isolated data-processor enforces capability allowlists and execution timeouts",
                "CodeMirror 6 script editor, versioned screen publishing, rollback, and read-only WS tickets",
              ],
            },
            {
              id: "iot-security",
              title: "Realtime IoT Telemetry & CI Quality Ratchets",
              badge: "Realtime & DevOps",
              summary:
                "Streams Mosquitto MQTT telemetry through alert rule evaluation into tenant-scoped Socket.IO rooms, protected by strict contract and bundle/migration checks.",
              bullets: [
                "Server-side Cesium Ion token proxy issues short-lived asset endpoints—zero long-lived keys in client",
                "Silent JWT refresh queue (15m access / 7d refresh) + 5MB chunked upload with MD5 instant-hit",
                "CI enforces typecheck, ESLint/Stylelint/cspell, bundle size budget, and DB migration drift checks",
              ],
            },
          ],
          layers: [
            { name: "@dt/rendering-engine", path: "packages/rendering-engine", role: "Dual-engine kernel (TwinViewer / CameraSync / ENU transforms / LOD / Picker)" },
            { name: "@dt/widgets", path: "packages/widgets", role: "Low-code widget library (17 built-in widgets + WidgetRenderer + registry)" },
            { name: "@dt/layout-engine", path: "packages/layout-engine", role: "Layout engine (pure coordinate math, snapping, 8-handle resize + Vue bindings)" },
            { name: "@dt/data-processor", path: "packages/data-processor", role: "Data pipeline & Web Worker script sandbox with capability allowlist" },
            { name: "@dt/shared-types", path: "packages/shared-types", role: "Shared TypeScript contracts (ApiResponse, DTOs, error codes, enums)" },
            { name: "@dt/builder & widget-server", path: "apps/frontend & apps/backend", role: "Vue 3 visual editor & published viewer + NestJS 12-module gateway (TimescaleDB / Redis / MQTT)" },
          ],
          roadmap: [
            { title: "Dual-Engine Kernel & 3-Pane Low-Code Editor", detail: "TwinViewer, 17 widgets, property/data/event panels, undo/redo, and public screen publishing.", done: true },
            { title: "Worker Script Sandbox & Live IoT Pipeline", detail: "MQTT ingestion, alert evaluation, tenant-isolated Socket.IO push, and browser E2E sandbox tests.", done: true },
            { title: "Cesium Ion Proxy & CI Quality Gates", detail: "Short-lived Ion asset endpoints verified live; 149 unit tests, 16 E2E specs, and drift/size ratchets.", done: true },
            { title: "OpenLayers 2D Mode & Yjs Collaboration", detail: "Approved for upcoming milestones to add 2D map switching and real-time multi-user editing.", done: false },
            { title: "Cesium Ion Terrain / 3D Tiles & Industrial Protocols", detail: "Extend endpoint proxy to terrain/3D Tiles and add OPC-UA / Modbus device drivers.", done: false },
            { title: "Rendering Performance & Memory Baselines", detail: "Frustum culling optimizations, parallel Web Workers, and long-session memory leak regression suite.", done: false },
          ],
          techStack: [
            { group: "Frontend & Visuals", items: ["Vue 3.4", "TypeScript 5.5", "Vite 5", "Pinia", "TailwindCSS", "ECharts 5.5", "CodeMirror 6"] },
            { group: "3D & Spatial", items: ["Cesium 1.121", "Three.js 0.168", "3D Tiles", "GLTF / PBR", "ENU Projection"] },
            { group: "Backend & Realtime", items: ["NestJS 10", "TypeORM", "PostgreSQL 15 / TimescaleDB", "Redis 7", "Socket.IO", "MQTT (Mosquitto)"] },
            { group: "Engineering & QA", items: ["pnpm Monorepo", "Playwright E2E", "OpenAPI 3.0", "Docker Compose", "GitHub Actions CI"] },
          ],
        },
      },
      {
        id: "videoflow",
        title: "VideoFlow AI",
        subtitle: "Agent-Driven Video Creation",
        description:
          "Multimodal AI Agent platform for automated video scripting, asset orchestration, and intelligent timeline editing.",
        status: "In Progress",
        statusTone: "active",
        tags: ["Next.js", "AI Agent", "Video", "TypeScript"],
        previewType: "videoflow",
        href: "/projects/videoflow",
        detail: {
          overview:
            "Reimagining non-linear video editing with multimodal AI agents: turn a creative brief into storyboard scripts, matched assets, and an editable multi-track timeline synced with natural-language edits.",
          role: "Frontend Architecture & Agent UX",
          timeline: "Core Timeline Prototyping",
          stageLabel: "Multi-Track Timeline & Agent Orchestration",
          metrics: [
            { label: "Core Pattern", value: "Next.js + Agent", hint: "Streaming tool calls driving timeline AST" },
            { label: "Interaction", value: "Chat + Direct Edit", hint: "Unified undo stack across AI and drag edits" },
          ],
          highlights: [
            {
              id: "timeline-ast",
              title: "Declarative Timeline AST & Tool Calling",
              badge: "AI Workflow",
              summary: "Models tracks, transitions, and captions as a strongly typed AST so LLM agents can make deterministic, reversible edits.",
              bullets: [
                "One-click storyboard-to-timeline structural mapping",
                "Shared command history between natural-language edits and manual dragging",
              ],
            },
          ],
          layers: [
            { name: "Timeline Engine", path: "src/engine/timeline", role: "Multi-track state machine, magnetic snap, and frame math" },
            { name: "Agent Orchestrator", path: "src/agent/tools", role: "Script decomposition, asset retrieval, and editing tools" },
          ],
          roadmap: [
            { title: "Declarative Timeline Model & Track UI", detail: "Multi-track layout, playhead sync, and basic clip manipulation.", done: true },
            { title: "Multimodal Agent Loop & Export Pipeline", detail: "Streaming tool execution and FFmpeg / WebCodecs rendering.", done: false },
          ],
          techStack: [
            { group: "Core Stack", items: ["Next.js", "React", "TypeScript", "AI Agent", "Tool Calling", "WebCodecs"] },
          ],
        },
      },
      {
        id: "text-to-sql",
        title: "Text-to-SQL Agent",
        subtitle: "Natural Language Data Analytics",
        description:
          "Ask business questions in plain language to generate validated SQL queries and interactive analytical visualizations.",
        status: "Concept",
        statusTone: "concept",
        tags: ["React", "LLM", "SQL", "Data Viz"],
        previewType: "text-to-sql",
        href: "/projects/text-to-sql",
        detail: {
          overview:
            "A natural-language analytics prototype pairing schema pruning, read-only SQL AST validation, and automated error-recovery loops to make LLM-generated queries auditable and reliable.",
          role: "Solo Design & Prototype",
          timeline: "Concept Validation",
          stageLabel: "SQL Generation & Chart Sync Preview",
          metrics: [
            { label: "Pipeline", value: "Schema → SQL → Viz", hint: "Read-only validation + self-correction loop" },
            { label: "Guardrails", value: "Read-Only AST", hint: "Blocks mutations and unbounded scans" },
          ],
          highlights: [
            {
              id: "sql-loop",
              title: "Schema Pruning & Self-Correction Loop",
              badge: "LLM Reliability",
              summary: "Retrieves only relevant table schemas, validates generated SQL via read-only AST checks, and feeds execution errors back for bounded auto-repair.",
              bullets: [
                "Infers chart encodings automatically from returned column types",
                "Exposes editable SQL alongside charts for full transparency",
              ],
            },
          ],
          layers: [
            { name: "Query Pipeline", path: "src/pipeline", role: "Schema retrieval, prompt orchestration, and read-only SQL guard" },
            { name: "Viz Renderer", path: "src/components/viz", role: "Automatic field-type inference and interactive charts" },
          ],
          roadmap: [
            { title: "Interactive Split-Pane Prototype", detail: "SQL code view synchronized with dynamic chart rendering.", done: true },
            { title: "Multi-Source Connectors & Semantic Layer", detail: "Planned PostgreSQL / DuckDB adapters and metric glossary.", done: false },
          ],
          techStack: [
            { group: "Core Stack", items: ["React", "TypeScript", "LLM", "SQL AST", "Data Viz"] },
          ],
        },
      },
    ],
    playground: [
      {
        id: "particles",
        title: "Three.js Particle Universe",
        description: "Real-time GPU particle cosmos with interactive force fields and dynamic lighting.",
        tags: ["Three.js", "WebGL", "Interaction"],
        previewType: "particles",
        href: "#playground",
      },
      {
        id: "shader-character",
        title: "Shader / Blender Lab",
        description: "Stylized 3D character shading, Fresnel rim lighting, and custom GLSL material studies.",
        tags: ["Blender", "GLSL", "Three.js"],
        previewType: "shader-character",
        href: "#playground",
      },
    ],
    capabilities: [
      {
        id: "frontend",
        icon: "frontend",
        title: "Frontend Engineering",
        description: "Modern web architecture, design systems, and runtime performance.",
        tags: ["React", "Next.js", "TypeScript"],
      },
      {
        id: "ai",
        icon: "ai",
        title: "AI Application",
        description: "Agent workflows, tool calling, and fluid streaming user interfaces.",
        tags: ["LLM", "Agent", "Tool Calling"],
      },
      {
        id: "motion",
        icon: "motion",
        title: "Interactive & Motion",
        description: "High-framerate micro-interactions and expressive choreography.",
        tags: ["Motion", "GSAP", "UI/UX"],
      },
      {
        id: "graphics",
        icon: "graphics",
        title: "3D & Graphics",
        description: "Real-time WebGL rendering, GLSL shaders, and 3D visualization.",
        tags: ["Three.js", "GLSL", "Blender"],
      },
    ],
    blogPosts: [
      {
        id: "post-1",
        title: "Scaling Instanced Three.js Rendering for Smart-City Digital Twins",
        date: "2026.10",
        tag: "WebGL",
        href: "#blog",
      },
      {
        id: "post-2",
        title: "Reliable Text-to-SQL Agents: Schema Pruning & Self-Correction Loops",
        date: "2026.08",
        tag: "AI Agent",
        href: "#blog",
      },
      {
        id: "post-3",
        title: "Writing a Fresnel Glass + Wireframe Hybrid Shader in GLSL",
        date: "2026.06",
        tag: "Shader",
        href: "#blog",
      },
    ],
    footer: {
      github: "GitHub",
      email: "lk@improving.dev",
      blog: "Blog",
      copyright: "© 2026 LK. All rights reserved.",
    },
  },
};
