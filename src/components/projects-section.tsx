"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/components/providers";
import { ProjectPreview } from "@/components/project-previews";

export function ProjectsSection() {
  const { t } = useI18n();
  const [featured, ...secondary] = t.projects;

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
            {t.sections.projectsTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--fg-muted)] sm:text-base">
            {t.sections.projectsSubtitle}
          </p>
        </div>

        {featured && (
          <Link
            href={featured.href}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <span>{t.sections.projectViewDetail}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>

      {/* Asymmetric Layout: 1 Flagship Horizontal Card + 2 Balanced Cards Below */}
      <div className="space-y-5">
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
          >
            <Link
              href={featured.href}
              className="surface-card group grid grid-cols-1 gap-6 rounded-2xl p-5 sm:p-7 lg:grid-cols-12 lg:items-center"
            >
              {/* Left Info */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        featured.statusTone === "active"
                          ? "bg-blue-500/12 text-blue-500 dark:text-blue-400"
                          : "bg-[var(--bg-subtle)] text-[var(--fg-muted)]"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {featured.status}
                    </span>
                    <span className="text-xs text-[var(--fg-subtle)]">{featured.subtitle}</span>
                  </div>

                  <h3 className="mt-3.5 text-xl font-semibold tracking-tight text-[var(--fg)] transition-colors group-hover:text-blue-500 dark:group-hover:text-blue-400 sm:text-2xl">
                    {featured.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                    {featured.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {featured.tags.map((tag) => (
                      <span
                        key={tag}
                        className="hairline-pill rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                    <span>{t.sections.projectViewDetail}</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-all group-hover:border-[var(--border-strong)] group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </div>

              {/* Right Visual Viewport */}
              <div className="lg:col-span-6">
                <div className="transition-transform duration-500 group-hover:scale-[1.015]">
                  <ProjectPreview type={featured.previewType} />
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Secondary 2-column Row */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {secondary.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                href={project.href}
                className="surface-card group flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <div className="mb-5 transition-transform duration-500 group-hover:scale-[1.015]">
                    <ProjectPreview type={project.previewType} />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)] transition-colors group-hover:text-blue-500 dark:group-hover:text-blue-400 sm:text-xl">
                      {project.title}
                    </h3>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        project.statusTone === "active"
                          ? "bg-blue-500/12 text-blue-500 dark:text-blue-400"
                          : "bg-[var(--bg-subtle)] text-[var(--fg-muted)]"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="hairline-pill rounded-full px-2.5 py-0.5 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-all group-hover:border-[var(--border-strong)] group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
