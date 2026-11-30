"use client";

import React from "react";
import { ArrowUpRight, BookOpen, Box, Cpu, Layers, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/components/providers";
import type { CapabilityItem } from "@/i18n/dictionary";

function CapabilityIcon({ type }: { type: CapabilityItem["icon"] }) {
  const cls = "h-4 w-4 text-blue-500 dark:text-blue-400";
  switch (type) {
    case "frontend":
      return <Layers className={cls} />;
    case "ai":
      return <Cpu className={cls} />;
    case "motion":
      return <Sparkles className={cls} />;
    case "graphics":
      return <Box className={cls} />;
  }
}

export function CapabilitiesAndBlogSection() {
  const { t } = useI18n();

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl border-t border-[var(--border)]/60 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Clean 2x2 Hairline Capabilities Matrix (No Nested Boxes) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
              {t.sections.capabilitiesTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
              {t.sections.capabilitiesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] sm:grid-cols-2">
            {t.capabilities.map((cap, index) => {
              const borderClasses = [
                index % 2 === 0 ? "sm:border-r" : "",
                index < 2 ? "border-b" : index === 2 ? "border-b sm:border-b-0" : "",
              ].join(" ");

              return (
                <div
                  key={cap.id}
                  className={`border-[var(--border)] p-5 transition-colors hover:bg-[var(--bg-subtle)]/50 ${borderClasses}`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]">
                      <CapabilityIcon type={cap.icon} />
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--fg)] sm:text-base">
                      {cap.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                    {cap.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--fg-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Technical Blog Card with Recent Articles */}
        <motion.div
          id="blog"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="flex flex-col lg:col-span-5"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
              {t.sections.blogTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
              {t.sections.blogSubtitle}
            </p>
          </div>

          <div className="surface-card flex flex-1 flex-col justify-between rounded-2xl p-5 sm:p-6">
            <div className="divide-y divide-[var(--border)]">
              {t.blogPosts.map((post) => (
                <a
                  key={post.id}
                  href={post.href}
                  className="group block py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--fg-subtle)]">
                    <span className="font-mono">{post.date}</span>
                    <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fg-muted)]">
                      {post.tag}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-start justify-between gap-3">
                    <h3 className="text-sm font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-blue-500 dark:group-hover:text-blue-400">
                      {post.title}
                    </h3>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border)]">
              <a
                href="#blog"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--fg)] hover:text-[var(--bg)]"
              >
                <BookOpen className="h-4 w-4" />
                <span>{t.sections.blogVisit}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
