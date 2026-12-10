"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Film, ArrowUpRight, X } from "lucide-react";

const HERO_SLIDER_REELS = [
  {
    id: "reel-1",
    tag: "01 · FEATURE FILM SUPPORT",
    title: "Period Set Expansion",
    spec: "2.39:1 ANAMORPHIC PLATE + AI WORLD",
    videoSrc: "/media/reel-feature.mp4",
  },
  {
    id: "reel-2",
    tag: "02 · AI HYBRID COMMERCIAL",
    title: "Monolith Horizon TVC",
    spec: "STUDIO PRODUCT + DIGITAL DESERT",
    videoSrc: "/media/reel-commercial.mp4",
  },
  {
    id: "reel-3",
    tag: "03 · CREATURES & VFX",
    title: "Mythic Horizon Sequence",
    spec: "LIVE PERFORMANCE + CREATURE ASSET",
    videoSrc: "/media/reel-creature.mp4",
  },
  {
    id: "reel-4",
    tag: "04 · VERTICAL MICRODRAMA",
    title: "Midnight Signal Series",
    spec: "9:16 CONTINUITY WORKFLOW",
    videoSrc: "/media/reel-microdrama.mp4",
  },
  {
    id: "reel-5",
    tag: "05 · PRODUCTION WORKFLOW",
    title: "Virtual Stage Pipeline",
    spec: "LOOK DEV + CONTINUITY SYSTEM",
    videoSrc: "/media/reel-workflow.mp4",
  },
];

export default function HeroShowreel() {
  const [activeReel, setActiveReel] = useState<(typeof HERO_SLIDER_REELS)[number] | null>(null);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-adko-bg pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* ADKO-Style Top Editorial Header with 3D Rotating Word Prism */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-6 text-center lg:px-10">
        {/* ADKO 3D Rotating Word Box: Storytelling. -> Filmmaking. -> World-Building. -> Storytelling. */}
        <div
          className="mx-auto flex h-[84px] items-center justify-center overflow-hidden sm:h-[112px]"
          style={{ perspective: "900px" }}
        >
          <div className="adko-prism relative h-[84px] w-full sm:h-[104px]">
            <div className="adko-prism-face-1 absolute inset-0 flex items-center justify-center backface-hidden">
              <span className="font-display text-6xl uppercase leading-none tracking-tight text-adko-black sm:text-8xl lg:text-[6.2rem]">
                Storytelling.
              </span>
            </div>
            <div className="adko-prism-face-2 absolute inset-0 flex items-center justify-center backface-hidden">
              <span className="font-display text-6xl uppercase leading-none tracking-tight text-adko-black sm:text-8xl lg:text-[6.2rem]">
                Filmmaking.
              </span>
            </div>
            <div className="adko-prism-face-3 absolute inset-0 flex items-center justify-center backface-hidden">
              <span className="font-display text-6xl uppercase leading-none tracking-tight text-adko-black sm:text-8xl lg:text-[6.2rem]">
                World-Building.
              </span>
            </div>
            <div className="adko-prism-face-4 absolute inset-0 flex items-center justify-center backface-hidden">
              <span className="font-display text-6xl uppercase leading-none tracking-tight text-adko-black sm:text-8xl lg:text-[6.2rem]">
                Cinema Craft.
              </span>
            </div>
          </div>
        </div>

        {/* ADKO Subtitle Line + Brief Headline */}
        <p className="mt-2 font-sans text-lg font-bold tracking-tight text-adko-ink uppercase sm:text-2xl">
          The story is real. The world has{" "}
          <span className="inline-block rounded-lg bg-adko-gold px-2.5 py-0.5 text-adko-black">
            no limits.
          </span>
        </p>

        <h1 className="sr-only">
          THE STORY IS REAL. THE WORLD HAS NO LIMITS. — AI Hybrid Film Studio
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-adko-ink/80 sm:text-base">
          We bring together live-action filmmaking, AI-powered production design and visual effects
          to create films, campaigns and cinematic worlds that go beyond the ordinary.
        </p>

        {/* Capability Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-adko-muted uppercase">
          <span className="text-adko-black">AI-Enhanced Feature Films</span>
          <span className="text-adko-ink/30">|</span>
          <span>AI Hybrid Films</span>
          <span className="text-adko-ink/30">|</span>
          <span>Commercials</span>
          <span className="text-adko-ink/30">|</span>
          <span>Digital Worlds</span>
        </div>

        {/* ADKO-Style Pill CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="adko-pill-btn inline-flex items-center gap-2 rounded-full bg-adko-btn px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black"
          >
            START A PROJECT
            <ArrowUpRight className="h-4 w-4 text-adko-gold" />
          </Link>

          <Link
            href="/work"
            className="adko-pill-btn inline-flex items-center gap-2 rounded-full border border-adko-ink/20 bg-adko-white px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-adko-black uppercase hover:border-adko-black"
          >
            EXPLORE OUR WORK
          </Link>

          <button
            type="button"
            onClick={() => setActiveReel(HERO_SLIDER_REELS[0])}
            className="inline-flex items-center gap-2 rounded-full bg-adko-amber px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-adko-black uppercase transition-transform hover:scale-[1.03]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            SHOWREEL
          </button>
        </div>
      </div>

      {/* ADKO EXACT SIGNATURE: 3D Skewed Entrance + Moving 480x550-style Rounded-40px Real Video Cards */}
      <div className="adko-hero-slider-in relative z-10 mt-12 w-full overflow-hidden py-4">
        {/* Left & Right #EDECEB Edge Gradient Effects */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-adko-bg via-adko-bg/75 to-transparent sm:w-44" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-adko-bg via-adko-bg/75 to-transparent sm:w-44" />

        <div className="animate-marquee gap-6 px-6">
          {[...HERO_SLIDER_REELS, ...HERO_SLIDER_REELS].map((reel, idx) => (
            <div
              key={`${reel.id}-${idx}`}
              onClick={() => setActiveReel(reel)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveReel(reel);
              }}
              className="group relative flex h-[380px] w-[310px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[36px] bg-adko-black p-6 shadow-2xl transition-transform duration-500 hover:-translate-y-2 hover:scale-[1.015] sm:h-[490px] sm:w-[420px] sm:rounded-[40px]"
            >
              {/* REAL Autoplaying Muted Looping Video */}
              <video
                src={reel.videoSrc}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />

              {/* Subtle Top & Bottom Mask for Readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-adko-black/70 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-adko-gold uppercase backdrop-blur-md">
                  {reel.tag}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-adko-white text-adko-black shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-adko-gold">
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </div>

              <div className="relative z-10">
                <p className="font-mono text-[10px] tracking-[0.16em] text-adko-white/80 uppercase">
                  {reel.spec}
                </p>
                <h2 className="mt-1 font-display text-3xl uppercase tracking-wide text-adko-white sm:text-4xl">
                  {reel.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Supporting Line */}
      <div className="relative z-10 mx-auto mt-8 max-w-3xl px-6 text-center">
        <p className="text-sm font-medium leading-relaxed text-adko-ink/75">
          From a single impossible shot to an entire cinematic world, we help filmmakers and brands
          turn ambitious ideas into images that feel made for the screen.
        </p>
      </div>

      {/* Interactive Video Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-adko-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-adko-black shadow-2xl">
            <div className="flex items-center justify-between border-b border-adko-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <Film className="h-4 w-4 text-adko-gold" />
                <span className="font-mono text-xs tracking-[0.15em] text-adko-gold uppercase">
                  {activeReel.tag} — {activeReel.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close showreel"
                className="rounded-full p-1.5 text-adko-white/70 transition-colors hover:bg-adko-white/10 hover:text-adko-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-adko-black">
              <video
                src={activeReel.videoSrc}
                className="h-full w-full object-cover"
                controls
                autoPlay
                loop
                playsInline
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
