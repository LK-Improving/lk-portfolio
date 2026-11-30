"use client";

import React from "react";

export function ProjectPreview({
  type,
}: {
  type: "digital-twin" | "videoflow" | "text-to-sql";
}) {
  if (type === "digital-twin") {
    return (
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070b14] p-4 text-slate-200">
        {/* Subtle blueprint grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.16) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Ambient radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 55% 58%, rgba(56,189,248,0.22), transparent 62%)",
          }}
        />

        {/* Top Mini Toolbar */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>SCENE · SMART_CAMPUS_V3</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-white/5 px-1.5 py-0.5 text-sky-300">INSTANCED 14.2K</span>
            <span className="rounded bg-white/5 px-1.5 py-0.5">60 FPS</span>
          </div>
        </div>

        {/* Isometric 3D City Silhouette SVG */}
        <div className="relative z-10 mt-3 flex items-center justify-center">
          <svg
            viewBox="0 0 360 165"
            className="h-40 w-full max-w-[360px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Base isometric plane */}
            <polygon
              points="180,152 330,96 180,44 30,96"
              fill="rgba(30, 58, 138, 0.18)"
              stroke="rgba(96, 165, 250, 0.35)"
              strokeWidth="1"
            />
            {/* Secondary grid lines */}
            <line x1="105" y1="70" x2="255" y2="124" stroke="rgba(96,165,250,0.18)" strokeWidth="0.8" />
            <line x1="255" y1="70" x2="105" y2="124" stroke="rgba(96,165,250,0.18)" strokeWidth="0.8" />

            {/* Building 1 - Tall Center Tower */}
            <polygon points="180,22 208,34 208,108 180,120" fill="rgba(56,189,248,0.22)" stroke="rgba(125,211,252,0.75)" strokeWidth="1" />
            <polygon points="180,22 152,34 152,108 180,120" fill="rgba(37,99,235,0.26)" stroke="rgba(96,165,250,0.65)" strokeWidth="1" />
            <polygon points="180,10 208,22 180,34 152,22" fill="rgba(186,230,253,0.35)" stroke="rgba(186,230,253,0.9)" strokeWidth="1" />

            {/* Building 2 - Left */}
            <polygon points="122,52 144,61 144,104 122,113" fill="rgba(56,189,248,0.16)" stroke="rgba(96,165,250,0.55)" strokeWidth="1" />
            <polygon points="122,52 100,61 100,104 122,113" fill="rgba(30,64,175,0.28)" stroke="rgba(96,165,250,0.45)" strokeWidth="1" />
            <polygon points="122,43 144,52 122,61 100,52" fill="rgba(147,197,253,0.25)" stroke="rgba(147,197,253,0.7)" strokeWidth="1" />

            {/* Building 3 - Right */}
            <polygon points="240,46 264,56 264,102 240,112" fill="rgba(56,189,248,0.18)" stroke="rgba(125,211,252,0.6)" strokeWidth="1" />
            <polygon points="240,46 216,56 216,102 240,112" fill="rgba(30,64,175,0.24)" stroke="rgba(96,165,250,0.45)" strokeWidth="1" />
            <polygon points="240,36 264,46 240,56 216,46" fill="rgba(147,197,253,0.28)" stroke="rgba(186,230,253,0.75)" strokeWidth="1" />

            {/* Building 4 - Foreground Accent */}
            <polygon points="180,96 200,104 200,132 180,140" fill="rgba(56,189,248,0.24)" stroke="rgba(125,211,252,0.65)" strokeWidth="1" />
            <polygon points="180,96 160,104 160,132 180,140" fill="rgba(37,99,235,0.28)" stroke="rgba(96,165,250,0.5)" strokeWidth="1" />
            <polygon points="180,88 200,96 180,104 160,96" fill="rgba(186,230,253,0.32)" stroke="rgba(186,230,253,0.8)" strokeWidth="1" />

            {/* Glowing Telemetry Nodes */}
            <circle cx="180" cy="10" r="3" fill="#38bdf8" />
            <circle cx="240" cy="36" r="2.5" fill="#60a5fa" />
            <circle cx="122" cy="43" r="2.5" fill="#34d399" />
          </svg>
        </div>

        {/* Bottom Mini Widgets */}
        <div className="relative z-10 mt-1 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
            <div className="text-[9px] text-slate-400">IoT Nodes</div>
            <div className="font-mono text-xs font-semibold text-sky-300">2,480</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
            <div className="text-[9px] text-slate-400">Energy</div>
            <div className="font-mono text-xs font-semibold text-emerald-300">-18.4%</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
            <div className="text-[9px] text-slate-400">Layers</div>
            <div className="font-mono text-xs font-semibold text-slate-200">12 Active</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "videoflow") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#090c14] p-3 text-slate-200">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-1 text-slate-300">VideoFlow Studio</span>
          </div>
          <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[9px] text-blue-300">
            AI AGENT
          </span>
        </div>

        {/* Preview + Inspector */}
        <div className="mt-2.5 grid grid-cols-12 gap-2">
          <div className="col-span-4 space-y-1.5">
            <div className="h-7 rounded-md border border-white/10 bg-white/[0.04] p-1.5">
              <div className="h-1.5 w-10 rounded bg-blue-400/50" />
              <div className="mt-1 h-1 w-14 rounded bg-white/15" />
            </div>
            <div className="h-7 rounded-md border border-white/10 bg-white/[0.04] p-1.5">
              <div className="h-1.5 w-12 rounded bg-purple-400/50" />
              <div className="mt-1 h-1 w-8 rounded bg-white/15" />
            </div>
          </div>

          {/* Monitor */}
          <div className="relative col-span-8 flex h-[62px] items-center justify-center overflow-hidden rounded-md border border-white/10 bg-gradient-to-br from-slate-800 via-indigo-950 to-sky-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(96,165,250,0.35),transparent_55%)]" />
            <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/40 backdrop-blur-sm">
              <div className="ml-0.5 h-0 w-0 border-y-[4px] border-l-[7px] border-y-transparent border-l-white" />
            </div>
          </div>
        </div>

        {/* Timeline Tracks */}
        <div className="relative mt-2.5 space-y-1.5 rounded-md border border-white/10 bg-black/30 p-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-[38%] rounded-sm bg-blue-500/45 border border-blue-400/50" />
            <div className="h-3 w-[44%] rounded-sm bg-indigo-500/40 border border-indigo-400/45" />
            <div className="h-3 w-[18%] rounded-sm bg-sky-500/35 border border-sky-400/40" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-2.5 w-[25%] rounded-sm bg-emerald-500/35 border border-emerald-400/40" />
            <div className="h-2.5 w-[60%] rounded-sm bg-purple-500/35 border border-purple-400/40" />
          </div>
          {/* Playhead */}
          <div className="pointer-events-none absolute bottom-1 top-1 left-[42%] w-px bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.9)]" />
        </div>
      </div>
    );
  }

  // text-to-sql
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#090c14] p-3 text-slate-200">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] font-mono text-slate-400">
        <span>SELECT · ANALYTICS_AGENT</span>
        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] text-emerald-300">
          SQL VALIDATED
        </span>
      </div>

      <div className="mt-2.5 grid h-[112px] grid-cols-12 gap-2.5">
        {/* SQL Code Pane */}
        <div className="col-span-6 rounded-md border border-white/10 bg-black/40 p-2 font-mono text-[9px] leading-4 text-slate-400">
          <div>
            <span className="text-blue-400">SELECT</span> region,
          </div>
          <div className="pl-2">
            <span className="text-sky-300">SUM</span>(revenue)
          </div>
          <div>
            <span className="text-blue-400">FROM</span> sales_q4
          </div>
          <div>
            <span className="text-blue-400">GROUP BY</span> 1
          </div>
          <div>
            <span className="text-blue-400">ORDER BY</span> 2 <span className="text-purple-300">DESC</span>;
          </div>
        </div>

        {/* Mini Bar Chart Pane */}
        <div className="col-span-6 flex flex-col justify-between rounded-md border border-white/10 bg-white/[0.02] p-2">
          <div className="text-[9px] font-mono text-slate-400">Q4 Growth</div>
          <div className="flex h-16 items-end gap-1.5 pt-2">
            {[38, 56, 48, 72, 65, 92].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600/70 to-sky-300/90"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
