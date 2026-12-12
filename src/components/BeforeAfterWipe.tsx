"use client";

import { Camera, Layers, Sparkles } from "lucide-react";
import VimeoPlayer from "@/components/VimeoPlayer";
import { SERVICES } from "@/data/studioContent";

const INTEGRATION_STAGES = [
  {
    icon: Camera,
    label: "Photographed Plate",
    detail: "Controlled location shoot, real actors, camera movement & original lens language.",
  },
  {
    icon: Layers,
    label: "Digital Expansion",
    detail: "Period architecture, vast landscapes & creature assets built to match plate lighting.",
  },
  {
    icon: Sparkles,
    label: "Final Integration",
    detail: "Scale, perspective, atmosphere & sequence continuity finished for cinema.",
  },
];

export default function BeforeAfterWipe() {
  const flagship = SERVICES[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-adko-ink/15 bg-adko-white shadow-xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-adko-ink/10 bg-adko-sand px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-adko-amber" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-adko-black uppercase sm:tracking-[0.16em]">
            Feature Film Integration · {flagship.title}
          </span>
        </div>
        <span className="font-mono text-[11px] text-adko-muted">
          Press play to watch live-action plate &amp; world integration
        </span>
      </div>

      {/* Real Vimeo Showcase Stage (Large mobile portrait-friendly height, 16:9 on desktop) */}
      <div className="h-[420px] w-full bg-adko-black sm:h-auto sm:aspect-video">
        <VimeoPlayer
          vimeoId={flagship.vimeoId}
          title={flagship.title}
          mode="facade"
        />
      </div>

      {/* 3-Step Integration Breakdown Strip */}
      <div className="grid grid-cols-1 divide-y divide-adko-ink/10 border-t border-adko-ink/10 bg-adko-white md:grid-cols-3 md:divide-x md:divide-y-0">
        {INTEGRATION_STAGES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-adko-gold text-adko-black">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-adko-black uppercase">
                  {item.label}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-adko-ink/75 sm:text-sm">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
