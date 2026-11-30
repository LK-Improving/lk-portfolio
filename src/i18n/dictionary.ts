export type Locale = "zh" | "en";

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
    playgroundTitle: string;
    playgroundSubtitle: string;
    playgroundEnter: string;
    capabilitiesTitle: string;
    capabilitiesSubtitle: string;
    blogTitle: string;
    blogSubtitle: string;
    blogVisit: string;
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
      playgroundTitle: "创意实验室",
      playgroundSubtitle: "Three.js、GLSL Shader 与交互动效的技术实验场。",
      playgroundEnter: "进入实验室",
      capabilitiesTitle: "工程能力",
      capabilitiesSubtitle: "多领域技术积累与完整产品交付实践。",
      blogTitle: "技术博客",
      blogSubtitle: "记录架构思考、AI 工程实践与图形学笔记。",
      blogVisit: "访问博客",
    },
    projects: [
      {
        id: "digital-twin",
        title: "数字孪生低代码平台",
        subtitle: "空间可视化与低代码编排",
        description:
          "面向智慧城市与园区场景的 3D 数字孪生构建平台，支持拖拽式大屏编排、实时物联网数据绑定、多图层场景漫游与高性能实例化渲染。",
        status: "开发中",
        statusTone: "active",
        tags: ["React", "Three.js", "TypeScript", "Low Code"],
        featured: true,
        previewType: "digital-twin",
        href: "#projects",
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
        href: "#projects",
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
        href: "#projects",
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
      playgroundTitle: "Creative Playground",
      playgroundSubtitle: "Experimental lab for Three.js, GLSL shaders, and interactive motion.",
      playgroundEnter: "Explore Lab",
      capabilitiesTitle: "Engineering Capabilities",
      capabilitiesSubtitle: "Cross-disciplinary craft from architecture to visual polish.",
      blogTitle: "Technical Blog",
      blogSubtitle: "Notes on architecture, AI engineering, and real-time graphics.",
      blogVisit: "Visit Blog",
    },
    projects: [
      {
        id: "digital-twin",
        title: "Digital Twin Low-Code Platform",
        subtitle: "3D Spatial Visualization & Orchestration",
        description:
          "A 3D digital twin builder for smart cities and industrial parks, featuring drag-and-drop dashboard composition, real-time IoT binding, and instanced WebGL rendering.",
        status: "In Progress",
        statusTone: "active",
        tags: ["React", "Three.js", "TypeScript", "Low Code"],
        featured: true,
        previewType: "digital-twin",
        href: "#projects",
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
        href: "#projects",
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
        href: "#projects",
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
