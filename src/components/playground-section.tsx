"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/components/providers";

function ParticleSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 460;
    const height = 220;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Fibonacci sphere points
    const count = 240;
    const points: { x: number; y: number; z: number }[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      });
    }

    let rafId = 0;
    let angle = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      angle += 0.006;

      ctx.clearRect(0, 0, width, height);

      // Subtle core glow
      const grad = ctx.createRadialGradient(width / 2, height / 2, 6, width / 2, height / 2, 100);
      grad.addColorStop(0, "rgba(56, 189, 248, 0.24)");
      grad.addColorStop(0.55, "rgba(59, 130, 246, 0.08)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const cosB = Math.cos(angle * 0.45);
      const sinB = Math.sin(angle * 0.45);

      for (let i = 0; i < count; i++) {
        const p = points[i];
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        const y2 = p.y * cosB - z1 * sinB;
        const z2 = p.y * sinB + z1 * cosB;

        const perspective = 2.6 / (2.6 - z2);
        const sx = width / 2 + x1 * 74 * perspective;
        const sy = height / 2 + y2 * 74 * perspective;
        const alpha = Math.max(0.15, (z2 + 1.2) / 2.2);
        const size = Math.max(0.8, 1.8 * perspective * alpha);

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = i % 5 === 0 ? `rgba(186, 230, 253, ${alpha})` : `rgba(96, 165, 250, ${alpha})`;
        ctx.fill();
      }
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full object-cover"
      aria-hidden="true"
    />
  );
}

function ShaderStudyVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1320] via-[#131829] to-[#0a0d14]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(129, 140, 248, 0.25), rgba(56, 189, 248, 0.08) 45%, transparent 70%)",
        }}
      />
      {/* Stylized 3D Fresnel Orb + Rim Rings */}
      <div className="relative flex items-center justify-center">
        <div className="h-28 w-28 rounded-full border border-sky-300/25 bg-gradient-to-br from-sky-200/35 via-indigo-500/25 to-slate-950 shadow-[inset_-12px_-12px_28px_rgba(0,0,0,0.65),inset_8px_8px_20px_rgba(186,230,253,0.45),0_0_45px_rgba(59,130,246,0.28)] transition-transform duration-500 group-hover:scale-105" />
        <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-dashed border-sky-400/20" />
        <div className="pointer-events-none absolute -right-12 top-2 rounded-md border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[9px] text-sky-300 backdrop-blur-sm">
          fresnel(N, V)
        </div>
      </div>
    </div>
  );
}

export function PlaygroundSection() {
  const { t } = useI18n();

  return (
    <section
      id="playground"
      className="mx-auto max-w-6xl border-t border-[var(--border)]/60 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
            {t.sections.playgroundTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--fg-muted)] sm:text-base">
            {t.sections.playgroundSubtitle}
          </p>
        </div>

        <a
          href="#playground"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <span>{t.sections.playgroundEnter}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {t.playground.map((item, idx) => (
          <motion.a
            key={item.id}
            href={item.href}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="surface-card group relative block overflow-hidden rounded-2xl"
          >
            {/* Visual Canvas Area */}
            <div className="relative h-52 w-full overflow-hidden bg-[#070a11]">
              {item.previewType === "particles" ? (
                <ParticleSphereCanvas />
              ) : (
                <ShaderStudyVisual />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070a11] to-transparent" />
            </div>

            {/* Clean Dark Glass Caption Area */}
            <div className="flex items-end justify-between gap-4 p-5">
              <div>
                <h3 className="text-base font-semibold tracking-tight text-[var(--fg)] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{item.description}</p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="hairline-pill rounded-full px-2.5 py-0.5 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-all group-hover:border-[var(--border-strong)] group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
