const MARQUEE_PILLARS = [
  "AI-ENHANCED PRODUCTION DESIGN",
  "LIVE-ACTION PLATE INTEGRATION",
  "DIGITAL SET EXTENSIONS",
  "CREATURES & PHOTOREAL ANIMALS",
  "AI HYBRID COMMERCIALS",
  "9:16 VERTICAL MICRODRAMAS",
  "PRODUCTION WORKFLOWS",
  "VIRTUAL PRODUCTION",
];

const MARQUEE_FRAMES = [
  { code: "2.39:1", label: "Feature Film World-Building" },
  { code: "16:9", label: "Hybrid Brand Campaigns" },
  { code: "9:16", label: "Vertical Microdramas" },
  { code: "VFX", label: "Set Extensions & Skies" },
  { code: "STAGE", label: "Partner LED Environments" },
  { code: "FLOW", label: "Continuity Pipelines" },
];

export default function MarqueeStrip() {
  return (
    <section className="border-y border-adko-ink/10 bg-adko-sand py-8 overflow-hidden">
      {/* Row 1: ADKO Bold Display Word Marquee */}
      <div className="relative overflow-hidden py-2">
        <div className="animate-marquee items-center gap-8">
          {[...MARQUEE_PILLARS, ...MARQUEE_PILLARS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-2xl tracking-wide text-adko-black uppercase sm:text-4xl">
                {item}
              </span>
              <span className="h-3 w-3 rounded-full bg-adko-amber" />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Format & Aspect Frame Pills */}
      <div className="relative mt-4 overflow-hidden py-1">
        <div className="animate-marquee-reverse items-center gap-4">
          {[...MARQUEE_FRAMES, ...MARQUEE_FRAMES, ...MARQUEE_FRAMES].map((frame, idx) => (
            <div
              key={`${frame.code}-${idx}`}
              className="flex items-center gap-3 rounded-full border border-adko-ink/10 bg-adko-white px-5 py-2.5 shadow-xs"
            >
              <span className="rounded-full bg-adko-gold px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-adko-black">
                {frame.code}
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-adko-ink uppercase">
                {frame.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
