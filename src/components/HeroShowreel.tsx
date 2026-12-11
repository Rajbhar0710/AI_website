"use client";

import { useEffect, useState } from "react";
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

const PRISM_WORDS = [
  { faceClass: "adko-prism-face-1", word: "Storytelling." },
  { faceClass: "adko-prism-face-2", word: "Live-Action." },
  { faceClass: "adko-prism-face-3", word: "Digital Worlds." },
  { faceClass: "adko-prism-face-4", word: "Filmmaking." },
];

export default function HeroShowreel() {
  const [activeReel, setActiveReel] = useState<(typeof HERO_SLIDER_REELS)[number] | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReel]);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-adko-white pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* ADKO-Style Top Editorial Header with Exact PDF Brief Hero Copy */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 text-center sm:px-6 lg:px-10">
        {/* Primary Tagline (Brief Pages 1 & 3) */}
        <p className="adko-fade-up mb-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-adko-muted uppercase sm:text-[11px]">
          Storytelling at its core. Technology at its edge.
        </p>

        {/* ADKO 3D Rotating Word Box */}
        <div
          className="mx-auto flex h-[84px] items-center justify-center py-1 sm:h-[106px]"
          style={{ perspective: "1000px" }}
        >
          <div className="adko-prism relative h-[76px] w-full sm:h-[96px]">
            {PRISM_WORDS.map(({ faceClass, word }) => (
              <div
                key={word}
                className={`adko-prism-face ${faceClass} absolute inset-0 flex items-center justify-center`}
              >
                <span className="whitespace-nowrap font-display text-[clamp(2.35rem,11vw,3.3rem)] uppercase leading-none tracking-tight text-adko-ink sm:text-[5rem] lg:text-[5.75rem]">
                  {word}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Exact PDF Hero Headline (Brief Page 11) */}
        <h1
          className="adko-fade-up mt-2 font-sans text-base font-bold tracking-[0.05em] text-adko-black uppercase sm:text-2xl sm:tracking-[0.06em]"
          style={{ animationDelay: "80ms" }}
        >
          The story is real. The world has{" "}
          <span className="inline-block rounded-md bg-adko-gold px-2 py-0.5 text-adko-black sm:px-2.5">
            no limits.
          </span>
        </h1>

        {/* Exact PDF Hero Sub-copy (Brief Page 11) */}
        <p
          className="adko-fade-up mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-adko-ink/80 sm:text-[15px]"
          style={{ animationDelay: "150ms" }}
        >
          We bring together live-action filmmaking, AI-powered production design and visual effects
          to create films, campaigns and cinematic worlds that go beyond the ordinary.
        </p>

        {/* Exact PDF Capability Strip (Brief Page 11) */}
        <div
          className="adko-fade-up mt-3.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-adko-muted uppercase sm:gap-x-4 sm:text-[11px] sm:tracking-[0.14em]"
          style={{ animationDelay: "210ms" }}
        >
          <span className="text-adko-black">AI-Enhanced Feature Films</span>
          <span className="text-adko-ink/30">|</span>
          <span>AI Hybrid Films</span>
          <span className="text-adko-ink/30">|</span>
          <span>Commercials</span>
          <span className="text-adko-ink/30">|</span>
          <span>Digital Worlds</span>
        </div>

        {/* Exact PDF Hero CTAs (Brief Pages 11 & 14) */}
        <div
          className="adko-fade-up mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5"
          style={{ animationDelay: "270ms" }}
        >
          <Link
            href="/contact"
            className="adko-pill-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-adko-btn px-4 py-2.5 text-[10px] font-bold tracking-[0.12em] text-adko-white uppercase hover:bg-adko-black sm:px-7 sm:py-3 sm:text-[11px] sm:tracking-[0.14em]"
          >
            START A PROJECT
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-adko-gold" />
          </Link>

          <Link
            href="/services/ai-enhanced-production-design"
            className="adko-pill-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-adko-black/20 bg-adko-gold/90 px-4 py-2.5 text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase hover:bg-adko-amber sm:px-6 sm:py-3 sm:text-[11px] sm:tracking-[0.14em]"
          >
            DISCUSS YOUR FILM
          </Link>

          <Link
            href="/work"
            className="adko-pill-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-adko-ink/20 bg-adko-white px-4 py-2.5 text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase hover:border-adko-black sm:px-7 sm:py-3 sm:text-[11px] sm:tracking-[0.14em]"
          >
            EXPLORE OUR WORK
          </Link>

          <button
            type="button"
            onClick={() => setActiveReel(HERO_SLIDER_REELS[0])}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-adko-ink/15 bg-adko-bg px-4 py-2.5 text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase transition-colors hover:bg-adko-amber sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[0.14em]"
          >
            <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
            SHOWREEL
          </button>
        </div>
      </div>

      {/* ADKO SIGNATURE: Permanently Diagonal 3D-Tilted Looping Card Ribbon */}
      <div className="relative z-10 mt-4 w-full overflow-hidden py-10 sm:mt-6 sm:py-16">
        {/* Clean White Left & Right Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-adko-white via-adko-white/75 to-transparent sm:w-36" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-adko-white via-adko-white/75 to-transparent sm:w-36" />

        <div className="adko-hero-slider-in">
          <div className="animate-marquee gap-4 px-4 sm:gap-7 sm:px-6">
            {[...HERO_SLIDER_REELS, ...HERO_SLIDER_REELS].map((reel, idx) => (
              <div
                key={`${reel.id}-${idx}`}
                onClick={() => setActiveReel(reel)}
                role="button"
                tabIndex={0}
                aria-label={`Play showreel: ${reel.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveReel(reel);
                  }
                }}
                className="group relative h-[280px] w-[230px] shrink-0 cursor-pointer overflow-hidden rounded-[26px] bg-adko-black shadow-[0_24px_50px_-16px_rgba(18,18,18,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-[1.02] sm:h-[380px] sm:w-[340px] sm:rounded-[36px]"
              >
                {/* Clean Autoplaying Muted Looping Video (uncluttered at rest on desktop like ADKO; subtle tap cue on mobile) */}
                <video
                  src={reel.videoSrc}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                />

                {/* Subtle Bottom Scrim + Hover-Reveal Details on Desktop / Tap Cue on Mobile */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100" />

                <div className="relative z-10 flex h-full flex-col justify-between p-4 opacity-100 transition-all duration-300 sm:p-6 sm:opacity-0 sm:group-hover:opacity-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="hidden rounded-full bg-adko-black/75 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-adko-gold uppercase backdrop-blur-md sm:inline-block">
                      {reel.tag}
                    </span>
                    <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-adko-white/90 text-adko-black shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-adko-gold sm:h-10 sm:w-10">
                      <Play className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                    </span>
                  </div>

                  <div>
                    <p className="hidden font-mono text-[10px] tracking-[0.14em] text-adko-white/80 uppercase sm:block">
                      {reel.spec}
                    </p>
                    <h2 className="mt-1 font-display text-xl uppercase tracking-wide text-adko-white sm:text-3xl">
                      {reel.title}
                    </h2>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exact PDF Hero Supporting Line & Studio Positioning (Brief Pages 1 & 11) */}
      <div className="relative z-10 mx-auto mt-4 max-w-3xl px-6 text-center">
        <p className="text-sm font-medium leading-relaxed text-adko-ink/85 sm:text-base">
          From a single impossible shot to an entire cinematic world, we help filmmakers and brands
          turn ambitious ideas into images that feel made for the screen.
        </p>
        <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-adko-muted uppercase">
          A filmmaker-led studio for live-action, AI-enhanced worlds and cinematic production.
        </p>
      </div>

      {/* Interactive Video Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-adko-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReel(null);
          }}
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
