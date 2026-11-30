"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/components/providers";
import { HeroCanvas } from "@/components/hero-canvas";

export function Hero() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.footer.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)]/60"
    >
      {/* Subtle architectural dot-grid fading out toward bottom */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_30%,transparent_100%)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          {/* Status Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
            </span>
            <span>{t.hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            <span className="block">{t.hero.titleLine1}</span>
            <span className="mt-1 block bg-gradient-to-r from-[var(--fg)] via-[var(--fg)] to-[var(--fg-muted)] bg-clip-text text-transparent">
              {t.hero.titleLine2}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {/* High-contrast monochrome primary pill (Linear / Vercel aesthetic) */}
            <a
              href="#projects"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--fg)] px-6 text-sm font-medium text-[var(--bg)] transition-all hover:opacity-90 active:scale-[0.98] w-full sm:w-auto"
            >
              <span>{t.hero.ctaProjects}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <div className="flex w-full items-center gap-3 sm:w-auto">
              <a
                href="#capabilities"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] sm:flex-initial"
              >
                {t.hero.ctaAbout}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:flex-initial cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-500">{t.hero.ctaCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.hero.ctaCopyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive 3D WebGL Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <HeroCanvas />
        </motion.div>
      </div>
    </section>
  );
}
