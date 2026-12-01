"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Compass, Layers } from "lucide-react";
import { useI18n } from "@/components/providers";

type EngineMode = "fusion" | "cesium" | "three";

export function DigitalTwinStage() {
  const { t } = useI18n();
  const [mode, setMode] = useState<EngineMode>("fusion");
  const [showEnu, setShowEnu] = useState(true);
  const [showIot, setShowIot] = useState(true);
  const [showLod, setShowLod] = useState(false);

  const showCesiumLayer = mode === "fusion" || mode === "cesium";
  const showThreeLayer = mode === "fusion" || mode === "three";

  const modes: { id: EngineMode; label: string }[] = [
    { id: "fusion", label: t.projectDetailUi.stageModeFusion },
    { id: "cesium", label: t.projectDetailUi.stageModeCesium },
    { id: "three", label: t.projectDetailUi.stageModeThree },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#070b14] text-slate-200">
      {/* Top Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-4 py-3 sm:px-5">
        {/* Engine Mode Segmented Control */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-black/40 p-1">
          {modes.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active ? "text-slate-950" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dt-stage-mode-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-slate-100"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Layer Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEnu((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              showEnu
                ? "border-sky-400/45 bg-sky-500/15 text-sky-300"
                : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{t.projectDetailUi.stageToggleEnu}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowIot((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              showIot
                ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-300"
                : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200"
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>{t.projectDetailUi.stageToggleIot}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLod((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              showLod
                ? "border-indigo-400/45 bg-indigo-500/15 text-indigo-300"
                : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{t.projectDetailUi.stageToggleLod}</span>
          </button>
        </div>
      </div>

      {/* Main Spatial Viewport */}
      <div className="relative min-h-[290px] w-full overflow-hidden p-4 sm:min-h-[340px] sm:p-6">
        {/* Background GIS Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: showCesiumLayer ? 0.32 : 0.08,
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.2) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 55%, rgba(56,189,248,0.18), transparent 65%)",
          }}
        />

        {/* Top Telemetry Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>TwinViewer · CameraSync 100ms</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-white/5 px-2 py-0.5 text-sky-300">
              {mode === "fusion"
                ? "Picker: Three → Cesium"
                : mode === "cesium"
                  ? "Picker: Cesium scene.pick"
                  : "Picker: Three.Raycaster"}
            </span>
            <span className="rounded bg-white/5 px-2 py-0.5">LOD 200ms</span>
          </div>
        </div>

        {/* Interactive Isometric SVG Stage */}
        <div className="relative z-10 my-3 flex items-center justify-center">
          <svg
            viewBox="0 0 540 230"
            className="h-52 w-full max-w-[540px] sm:h-60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cesium Macro GIS Plane & 3D Tiles Grid */}
            <g
              style={{
                opacity: showCesiumLayer ? 1 : 0.14,
                transition: "opacity 350ms ease",
              }}
            >
              <polygon
                points="270,210 490,130 270,54 50,130"
                fill="rgba(30, 58, 138, 0.2)"
                stroke="rgba(96, 165, 250, 0.48)"
                strokeWidth="1.2"
              />
              <line x1="160" y1="92" x2="380" y2="170" stroke="rgba(96,165,250,0.22)" strokeWidth="0.9" />
              <line x1="380" y1="92" x2="160" y2="170" stroke="rgba(96,165,250,0.22)" strokeWidth="0.9" />
              <line x1="105" y1="111" x2="325" y2="189" stroke="rgba(96,165,250,0.14)" strokeWidth="0.8" />
              <line x1="435" y1="111" x2="215" y2="189" stroke="rgba(96,165,250,0.14)" strokeWidth="0.8" />
              {/* Macro GIS Tile Label */}
              <text x="84" y="138" fill="rgba(147,197,253,0.75)" fontSize="9" fontFamily="monospace">
                CESIUM · 3D TILES / GIS
              </text>
            </g>

            {/* LOD Rings */}
            {showLod && (
              <g>
                <ellipse
                  cx="270"
                  cy="132"
                  rx="155"
                  ry="54"
                  stroke="rgba(129, 140, 248, 0.5)"
                  strokeDasharray="5 5"
                  strokeWidth="1"
                />
                <ellipse
                  cx="270"
                  cy="132"
                  rx="92"
                  ry="32"
                  stroke="rgba(165, 180, 252, 0.72)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text x="366" y="114" fill="#a5b4fc" fontSize="9" fontFamily="monospace">
                  LOD L1 · 200ms
                </text>
                <text x="304" y="128" fill="#c7d2fe" fontSize="9" fontFamily="monospace">
                  LOD L0
                </text>
              </g>
            )}

            {/* Three.js Micro PBR / GLTF Models */}
            <g
              style={{
                opacity: showThreeLayer ? 1 : 0.16,
                transition: "opacity 350ms ease",
              }}
            >
              {/* Center Core Tower */}
              <polygon points="270,32 308,48 308,144 270,160" fill="rgba(56,189,248,0.24)" stroke="rgba(125,211,252,0.85)" strokeWidth="1.2" />
              <polygon points="270,32 232,48 232,144 270,160" fill="rgba(37,99,235,0.30)" stroke="rgba(96,165,250,0.75)" strokeWidth="1.2" />
              <polygon points="270,16 308,32 270,48 232,32" fill="rgba(186,230,253,0.40)" stroke="rgba(224,242,254,0.95)" strokeWidth="1.2" />

              {/* Left Substation */}
              <polygon points="184,74 214,87 214,142 184,154" fill="rgba(56,189,248,0.18)" stroke="rgba(96,165,250,0.65)" strokeWidth="1" />
              <polygon points="184,74 154,87 154,142 184,154" fill="rgba(30,64,175,0.32)" stroke="rgba(96,165,250,0.5)" strokeWidth="1" />
              <polygon points="184,62 214,74 184,87 154,74" fill="rgba(147,197,253,0.30)" stroke="rgba(186,230,253,0.8)" strokeWidth="1" />

              {/* Right Factory Wing */}
              <polygon points="356,68 388,82 388,138 356,152" fill="rgba(56,189,248,0.20)" stroke="rgba(125,211,252,0.7)" strokeWidth="1" />
              <polygon points="356,68 324,82 324,138 356,152" fill="rgba(30,64,175,0.28)" stroke="rgba(96,165,250,0.5)" strokeWidth="1" />
              <polygon points="356,55 388,68 356,82 324,68" fill="rgba(147,197,253,0.32)" stroke="rgba(186,230,253,0.8)" strokeWidth="1" />

              {/* Foreground Control Node */}
              <polygon points="270,136 296,147 296,184 270,195" fill="rgba(56,189,248,0.26)" stroke="rgba(125,211,252,0.75)" strokeWidth="1" />
              <polygon points="270,136 244,147 244,184 270,195" fill="rgba(37,99,235,0.30)" stroke="rgba(96,165,250,0.6)" strokeWidth="1" />
              <polygon points="270,125 296,136 270,147 244,136" fill="rgba(186,230,253,0.36)" stroke="rgba(186,230,253,0.85)" strokeWidth="1" />
            </g>

            {/* ENU Local Coordinate Anchor */}
            {showEnu && (
              <g>
                <line x1="270" y1="160" x2="335" y2="183" stroke="#f87171" strokeWidth="1.4" />
                <line x1="270" y1="160" x2="205" y2="183" stroke="#4ade80" strokeWidth="1.4" />
                <line x1="270" y1="160" x2="270" y2="96" stroke="#38bdf8" strokeWidth="1.4" />
                <text x="340" y="187" fill="#fca5a5" fontSize="9" fontFamily="monospace">E (X)</text>
                <text x="182" y="187" fill="#86efac" fontSize="9" fontFamily="monospace">N (Y)</text>
                <text x="275" y="102" fill="#7dd3fc" fontSize="9" fontFamily="monospace">U (Z)</text>
              </g>
            )}

            {/* IoT Telemetry Beacons */}
            {showIot && (
              <g>
                <circle cx="270" cy="16" r="4" fill="#38bdf8" />
                <circle cx="270" cy="16" r="10" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1" />
                <rect x="284" y="6" width="128" height="20" rx="5" fill="rgba(7,11,20,0.85)" stroke="rgba(56,189,248,0.45)" />
                <text x="292" y="19" fill="#bae6fd" fontSize="9" fontFamily="monospace">
                  TRANS-001 · 62.4°C
                </text>

                <circle cx="184" cy="62" r="3.5" fill="#34d399" />
                <rect x="64" y="44" width="108" height="20" rx="5" fill="rgba(7,11,20,0.85)" stroke="rgba(52,211,153,0.45)" />
                <text x="72" y="57" fill="#a7f3d0" fontSize="9" fontFamily="monospace">
                  MQTT · 24 msg/s
                </text>

                <circle cx="356" cy="55" r="3.5" fill="#60a5fa" />
              </g>
            )}
          </svg>
        </div>

        {/* Footer Hint */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-slate-400">
          <span>{t.projectDetailUi.stageHint}</span>
          <span className="font-mono text-[10px] text-slate-500">
            ENU Anchor · Alpha Overlay
          </span>
        </div>
      </div>
    </div>
  );
}
