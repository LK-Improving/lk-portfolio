"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Cpu,
  FolderTree,
  GitBranch,
  Info,
} from "lucide-react";
import { useI18n } from "@/components/providers";
import { DigitalTwinStage } from "@/components/digital-twin-stage";
import { ProjectPreview } from "@/components/project-previews";

type DetailTab = "architecture" | "monorepo" | "roadmap";

export function ProjectDetailView({ projectId }: { projectId: string }) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<DetailTab>("architecture");

  const projectIndex = t.projects.findIndex((p) => p.id === projectId);
  const project = t.projects[projectIndex >= 0 ? projectIndex : 0];
  const prevProject =
    projectIndex > 0 ? t.projects[projectIndex - 1] : t.projects[t.projects.length - 1];
  const nextProject =
    projectIndex >= 0 && projectIndex < t.projects.length - 1
      ? t.projects[projectIndex + 1]
      : t.projects[0];

  const tabs: { id: DetailTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "architecture",
      label: t.projectDetailUi.tabArchitecture,
      icon: <Cpu className="h-4 w-4" />,
    },
    {
      id: "monorepo",
      label: t.projectDetailUi.tabMonorepo,
      icon: <FolderTree className="h-4 w-4" />,
    },
    {
      id: "roadmap",
      label: t.projectDetailUi.tabRoadmap,
      icon: <GitBranch className="h-4 w-4" />,
    },
  ];

  const doneRoadmap = project.detail.roadmap.filter((r) => r.done);
  const nextRoadmap = project.detail.roadmap.filter((r) => !r.done);

  return (
    <article className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-12">
      {/* Breadcrumb Back Link */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          <span>{t.projectDetailUi.backToProjects}</span>
        </Link>

        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
            project.statusTone === "active"
              ? "border-blue-500/30 bg-blue-500/10 text-blue-500 dark:text-blue-400"
              : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]"
          }`}
        >
          {project.statusTone === "active" ? (
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
            </span>
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          )}
          <span>{project.status}</span>
        </span>
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm font-medium text-blue-500 dark:text-blue-400">
          {project.subtitle}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          {project.detail.overview}
        </p>

        {/* Meta Row: Role + Stage + Tags */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[var(--border)] py-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="text-[var(--fg-subtle)]">{t.projectDetailUi.roleLabel}:</span>
            <span className="font-medium text-[var(--fg)]">{project.detail.role}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[var(--fg-subtle)]">{t.projectDetailUi.timelineLabel}:</span>
            <span className="font-medium text-[var(--fg)]">{project.detail.timeline}</span>
          </div>
        </div>

        {/* Honest In-Progress / Concept Banner */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
          <span>
            {project.statusTone === "active"
              ? t.projectDetailUi.inProgressNotice
              : t.projectDetailUi.conceptNotice}
          </span>
        </div>
      </motion.header>

      {/* Metrics Strip (Hairline Divided Grid, No Nested Boxes) */}
      <section className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] sm:grid-cols-2 lg:grid-cols-4">
        {project.detail.metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={`border-[var(--border)] p-4 sm:p-5 ${
              idx < project.detail.metrics.length - 1 ? "border-b lg:border-b-0 lg:border-r" : ""
            } ${idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0 lg:border-r"}`}
          >
            <div className="text-xs text-[var(--fg-subtle)]">{metric.label}</div>
            <div className="mt-1.5 font-mono text-lg font-semibold tracking-tight text-[var(--fg)]">
              {metric.value}
            </div>
            {metric.hint && (
              <div className="mt-1 text-xs leading-snug text-[var(--fg-muted)]">
                {metric.hint}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Interactive Stage */}
      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium tracking-wide text-[var(--fg-muted)]">
            {project.detail.stageLabel}
          </h2>
        </div>

        {project.previewType === "digital-twin" ? (
          <DigitalTwinStage />
        ) : (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-6">
            <ProjectPreview type={project.previewType} />
          </div>
        )}
      </section>

      {/* Interactive Tabbed Deep-Dive */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-detail-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--fg)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon}
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "architecture" && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-6 space-y-4"
            >
              {project.detail.highlights.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--fg)] sm:text-lg">
                      {item.title}
                    </h3>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg-muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "monorepo" && (
            <motion.div
              key="monorepo"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
            >
              <div className="divide-y divide-[var(--border)]">
                {project.detail.layers.map((layer) => (
                  <div
                    key={layer.name}
                    className="grid grid-cols-1 gap-2 p-4 transition-colors hover:bg-[var(--bg-subtle)]/40 sm:grid-cols-12 sm:items-center sm:px-6 sm:py-4"
                  >
                    <div className="sm:col-span-4">
                      <div className="font-mono text-sm font-semibold text-[var(--fg)]">
                        {layer.name}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[var(--fg-subtle)]">
                        {layer.path}
                      </div>
                    </div>
                    <div className="text-sm leading-relaxed text-[var(--fg-muted)] sm:col-span-8">
                      {layer.role}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "roadmap" && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {/* Done Column */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-500 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t.projectDetailUi.roadmapDone}</span>
                </div>
                <div className="space-y-4">
                  {doneRoadmap.map((item) => (
                    <div key={item.title} className="border-l-2 border-emerald-500/40 pl-3.5">
                      <h4 className="text-sm font-medium text-[var(--fg)]">{item.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next / In Progress Column */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-blue-500 dark:text-blue-400">
                  <Clock3 className="h-4 w-4" />
                  <span>{t.projectDetailUi.roadmapNext}</span>
                </div>
                <div className="space-y-4">
                  {nextRoadmap.map((item) => (
                    <div key={item.title} className="border-l-2 border-blue-500/40 pl-3.5">
                      <h4 className="text-sm font-medium text-[var(--fg)]">{item.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Tech Stack Matrix */}
      <section className="mt-12 border-t border-[var(--border)]/70 pt-10">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
          {t.projectDetailUi.techStackTitle}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.detail.techStack.map((group) => (
            <div
              key={group.group}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
            >
              <div className="text-xs font-medium text-[var(--fg-subtle)]">{group.group}</div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="hairline-pill rounded-full px-2.5 py-0.5 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Prev / Next Navigation */}
      <nav className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border)]/70 pt-8 sm:grid-cols-2">
        <Link
          href={prevProject.href}
          className="surface-card group flex flex-col rounded-2xl p-4 sm:p-5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            {t.projectDetailUi.prevProject}
          </span>
          <span className="mt-1.5 text-sm font-semibold text-[var(--fg)] sm:text-base">
            {prevProject.title}
          </span>
        </Link>

        <Link
          href={nextProject.href}
          className="surface-card group flex flex-col items-start rounded-2xl p-4 sm:items-end sm:p-5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
            {t.projectDetailUi.nextProject}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="mt-1.5 text-sm font-semibold text-[var(--fg)] sm:text-base">
            {nextProject.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
