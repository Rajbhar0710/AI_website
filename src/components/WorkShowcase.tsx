"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, PORTFOLIO_FILTERS } from "@/data/studioContent";
import ScrollReveal from "@/components/ScrollReveal";

const CASE_STUDY_VIDEOS: Record<string, string> = {
  "cs-ancient-citadel": "/media/reel-feature.mp4",
  "cs-luxury-campaign": "/media/reel-commercial.mp4",
  "cs-vertical-thriller": "/media/reel-microdrama.mp4",
  "cs-hybrid-short": "/media/reel-creature.mp4",
};

export default function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredStudies =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === activeFilter);

  return (
    <section id="work" className="border-t border-adko-ink/10 bg-adko-bg py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* ADKO-Style "recent campaigns" / Selected Works Header */}
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
                Recent Campaigns &amp; Selected Works
              </p>
              <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-tight text-adko-black sm:text-7xl">
                Selected Works.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-adko-ink/75">
              Sticky full-frame video reels paired with verified production breakdowns—what was
              filmed live-action, what was digitally created, and the final screen result.
            </p>
          </div>
        </ScrollReveal>

        {/* 7 Brief-Approved Portfolio Filters (No Pre-Vis Filter) */}
        <div
          className="-mx-6 mb-10 flex flex-nowrap gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:mb-12 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-full px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-all sm:px-5 sm:py-2.5 sm:text-[11px] ${
                  active
                    ? "bg-adko-black text-adko-gold shadow-sm"
                    : "border border-adko-ink/15 bg-adko-white text-adko-ink hover:border-adko-black"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* ADKO SIGNATURE: Sticky 62vh–70vh Full-Width Looping Video Campaigns */}
        {filteredStudies.length === 0 ? (
          <div className="rounded-3xl border border-adko-ink/12 bg-adko-white p-12 text-center shadow-sm">
            <p className="font-display text-3xl uppercase text-adko-black">
              {activeFilter} Case Studies
            </p>
            <p className="mt-2 text-sm text-adko-muted">
              Approved project reels and breakdowns for this category can be linked here once
              cleared for publication.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredStudies.map((study, idx) => {
              const videoSrc = CASE_STUDY_VIDEOS[study.id] ?? "/media/reel-feature.mp4";
              return (
                <article
                  key={study.id}
                  style={{ top: `${84 + idx * 14}px` }}
                  className="group overflow-hidden rounded-[32px] border border-adko-ink/10 bg-adko-white shadow-xl lg:sticky"
                >
                  {/* ADKO project-content-block: Tall Looping Video Showcase */}
                  <div className="relative h-[340px] w-full overflow-hidden bg-adko-black sm:h-[460px]">
                    {study.aspect === "9:16" ? (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(254,189,21,0.12),_#121212_65%)] p-4">
                        <div className="aspect-[9/16] h-full overflow-hidden rounded-2xl border border-adko-white/15 bg-adko-black shadow-2xl">
                          <video
                            src={videoSrc}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                          />
                        </div>
                      </div>
                    ) : (
                      <video
                        src={videoSrc}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

                    {/* Top Badge & Format Pill (ADKO project-button-wrapper) */}
                    <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-6 sm:top-6">
                      <span className="rounded-full bg-adko-gold px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
                        {study.category}
                      </span>
                      <span className="rounded-full bg-adko-black/65 px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-adko-white/85 uppercase backdrop-blur-md sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em]">
                        {study.format}
                      </span>
                    </div>

                    {/* Bottom Title + Hover-Reveal "View Campaign" Button */}
                    <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between gap-3 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:gap-4">
                      <h3 className="font-display text-2xl uppercase leading-none tracking-tight text-adko-white sm:text-5xl">
                        {study.title}
                      </h3>
                      <Link
                        href="/contact"
                        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-adko-white px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.12em] text-adko-black uppercase transition-all duration-300 group-hover:bg-adko-gold sm:px-6 sm:py-3 sm:text-xs"
                      >
                        View Campaign
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Brief-Mandated Breakdown Bar (Challenge, Approach, Live-Action, Digital, Result) */}
                  <div className="grid grid-cols-1 gap-4 bg-adko-white p-6 sm:grid-cols-2 lg:grid-cols-5 sm:p-7">
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-adko-muted uppercase">
                        Creative Challenge
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-adko-ink/85">
                        {study.challenge}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-adko-ink/10 bg-adko-sand p-3.5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-adko-dark uppercase">
                        Production Approach
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-adko-ink/85">
                        {study.approach}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-adko-bg p-3.5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-adko-black uppercase">
                        Live-Action Plate
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-adko-ink/80">
                        {study.liveAction}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-adko-amber/20 p-3.5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-adko-dark uppercase">
                        Digitally Created
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-adko-dark/85">
                        {study.digitalCreated}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-adko-muted uppercase">
                        Final Result
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-adko-black">
                        {study.result}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
