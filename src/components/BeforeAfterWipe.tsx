"use client";

import { useState } from "react";
import { MoveHorizontal, Camera, Sparkles } from "lucide-react";

export default function BeforeAfterWipe() {
  const [split, setSplit] = useState(52);

  return (
    <div className="overflow-hidden rounded-3xl border border-adko-ink/15 bg-adko-white shadow-xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-adko-ink/10 bg-adko-sand px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-adko-amber" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-adko-black uppercase">
            Plate-to-World Wipe · Feature Film Integration
          </span>
        </div>
        <span className="font-mono text-[11px] text-adko-muted">
          Drag slider to compare live-action plate vs. enhanced frame
        </span>
      </div>

      {/* Interactive Comparison Stage */}
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-adko-black sm:aspect-[16/9]">
        {/* RIGHT LAYER: Completed AI-Enhanced Frame */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,_rgba(255,183,3,0.24),_transparent_50%),radial-gradient(circle_at_25%_80%,_rgba(254,189,21,0.16),_transparent_55%),linear-gradient(135deg,_#1c1813_0%,_#151412_50%,_#0b0b0c_100%)]">
          <div className="film-grain absolute inset-0 opacity-60" />
          <svg
            viewBox="0 0 1200 675"
            className="h-full w-full opacity-60"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="skyGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffb703" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#121212" stopOpacity="0.92" />
              </linearGradient>
            </defs>
            <rect width="1200" height="675" fill="url(#skyGlow)" />
            <path
              d="M0 470 L140 430 L210 350 L260 350 L290 410 L420 390 L480 270 L530 270 L570 360 L690 330 L770 210 L830 210 L880 340 L1020 380 L1200 420 L1200 675 L0 675 Z"
              fill="#12100e"
              stroke="#febd15"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            <circle cx="800" cy="180" r="95" fill="#febd15" fillOpacity="0.12" />
          </svg>

          <div className="absolute right-3 bottom-3 flex max-w-[44%] items-center gap-1.5 rounded-full bg-adko-gold px-2.5 py-1 shadow-lg sm:right-5 sm:bottom-5 sm:max-w-none sm:gap-2 sm:px-4 sm:py-1.5">
            <Sparkles className="h-3 w-3 shrink-0 text-adko-black sm:h-3.5 sm:w-3.5" />
            <span className="truncate font-mono text-[9px] font-bold tracking-[0.08em] text-adko-black uppercase sm:text-[11px] sm:tracking-[0.12em]">
              Completed Enhanced Frame
            </span>
          </div>
          <div className="absolute right-5 top-5 hidden rounded-xl border border-adko-white/15 bg-adko-black/80 px-3.5 py-2.5 text-right backdrop-blur-md sm:block">
            <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-adko-gold uppercase">
              Digital Extension + Atmosphere
            </p>
            <p className="mt-0.5 text-xs text-adko-white/90">
              Ancient citadel, horizon scale &amp; lens-matched haze
            </p>
          </div>
        </div>

        {/* LEFT LAYER: Original Live-Action Plate */}
        <div
          className="absolute inset-0 overflow-hidden bg-[linear-gradient(135deg,_#2a2a2c_0%,_#1b1b1d_60%,_#121214_100%)]"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <svg
            viewBox="0 0 1200 675"
            className="h-full w-full opacity-55"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect width="1200" height="675" fill="#1e1e20" />
            <line x1="0" y1="470" x2="1200" y2="470" stroke="#edeceb" strokeOpacity="0.22" />
            <rect
              x="120"
              y="340"
              width="320"
              height="130"
              fill="#2c2d2f"
              stroke="#edeceb"
              strokeOpacity="0.25"
            />
            <rect
              x="760"
              y="370"
              width="260"
              height="100"
              fill="#252628"
              stroke="#edeceb"
              strokeOpacity="0.2"
            />
          </svg>

          <div className="absolute bottom-3 left-3 flex max-w-[44%] items-center gap-1.5 rounded-full bg-adko-white px-2.5 py-1 shadow-lg sm:bottom-5 sm:left-5 sm:max-w-none sm:gap-2 sm:px-4 sm:py-1.5">
            <Camera className="h-3 w-3 shrink-0 text-adko-black sm:h-3.5 sm:w-3.5" />
            <span className="truncate font-mono text-[9px] font-bold tracking-[0.08em] text-adko-black uppercase sm:text-[11px] sm:tracking-[0.12em]">
              Original Live-Action Plate
            </span>
          </div>
          <div className="absolute left-5 top-5 hidden rounded-xl border border-adko-white/15 bg-adko-black/80 px-3.5 py-2.5 backdrop-blur-md sm:block">
            <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-adko-white uppercase">
              Controlled Location Shoot
            </p>
            <p className="mt-0.5 text-xs text-adko-white/75">
              35mm Anamorphic · Real actors &amp; foreground set wall
            </p>
          </div>
        </div>

        {/* Vertical Divider Line + Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-adko-white shadow-xl"
          style={{ left: `${split}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-adko-black bg-adko-gold text-adko-black shadow-xl transition-transform">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare live-action plate and enhanced frame"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
    </div>
  );
}
