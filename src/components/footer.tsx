"use client";

import React from "react";
import { BookOpen, Github, Mail } from "lucide-react";
import { useI18n } from "@/components/providers";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-[var(--border)]/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-[var(--fg-muted)] sm:flex-row sm:px-8">
        <div className="flex items-center gap-1.5 font-semibold tracking-wider text-[var(--fg)]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500" />
          <span>LK</span>
          <span className="font-normal text-[var(--fg-muted)]">.PORTFOLIO</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href="https://github.com/LK-Improving"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>{t.footer.github}</span>
          </a>
          <a
            href={`mailto:${t.footer.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{t.footer.email}</span>
          </a>
          <a
            href="#blog"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{t.footer.blog}</span>
          </a>
        </div>

        <p className="text-[var(--fg-subtle)]">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
