import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroShowreel from "@/components/HeroShowreel";
import MarqueeStrip from "@/components/MarqueeStrip";
import BeforeAfterWipe from "@/components/BeforeAfterWipe";
import ServicesShowcase from "@/components/ServicesShowcase";
import WorkShowcase from "@/components/WorkShowcase";
import FaqAccordion from "@/components/FaqAccordion";
import SceneEnquiryForm from "@/components/SceneEnquiryForm";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { ABOUT_COPY, APPROACH_STAGES } from "@/data/studioContent";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />

      <main>
        {/* 1. HERO SHOWREEL */}
        <HeroShowreel />

        {/* 2. WHAT WE DO */}
        <section id="about" className="border-t border-adko-ink/10 bg-adko-bg py-24 lg:py-32">
          <ScrollReveal className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:items-end lg:px-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
                What We Do · Filmmaker-Led Partner
              </p>
              <h2 className="mt-4 font-display text-4xl uppercase leading-[0.98] tracking-tight text-adko-black sm:text-6xl">
                We don’t just generate visuals. We make them belong in the film.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-adko-ink/80">
                A spectacular environment means nothing if it does not serve the scene. We approach
                every project through the eyes of filmmakers—considering story, performance,
                production design, camera, lighting, atmosphere and the final audience experience.
                AI is one part of the craft. The finished frame is what matters.
              </p>
              <Link
                href="/about"
                className="adko-pill-btn mt-7 inline-flex items-center gap-2 rounded-full bg-adko-btn px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black"
              >
                ABOUT OUR STUDIO
                <ArrowUpRight className="h-4 w-4 text-adko-gold" />
              </Link>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. CONTINUOUS HORIZONTAL MARQUEE STRIP */}
        <MarqueeStrip />

        {/* 4. FEATURE FILM HOOK + BEFORE / AFTER CURIOSITY TRIGGER */}
        <section className="bg-adko-white py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <ScrollReveal className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
                  AI-Enhanced Production Design · Live-Action Integration
                </p>
                <h2 className="mt-3 font-display text-4xl uppercase leading-[0.98] tracking-tight text-adko-black sm:text-6xl">
                  Your story needs a world. Not every part of that world needs to be built.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-adko-ink/80 sm:text-base">
                  A vast kingdom. A creature that has never existed. A city from another era. An
                  environment too ambitious for a conventional location shoot. We help develop and
                  integrate these visual elements into live-action footage, with attention to
                  perspective, lighting, camera language and narrative continuity.
                </p>
                <Link
                  href="/services/ai-enhanced-production-design"
                  className="adko-pill-btn mt-6 inline-flex items-center gap-2 rounded-full bg-adko-btn px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black"
                >
                  LET’S TALK ABOUT YOUR FILM
                  <ArrowUpRight className="h-4 w-4 text-adko-gold" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={120}>
              <BeforeAfterWipe />
            </ScrollReveal>
          </div>
        </section>

        {/* 5. THE HYBRID ADVANTAGE */}
        <section className="border-t border-adko-ink/10 bg-adko-sand py-20">
          <ScrollReveal className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <div className="rounded-3xl bg-adko-dark p-8 text-adko-white shadow-xl sm:p-12 lg:p-16">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-gold uppercase">
                The Hybrid Advantage
              </p>
              <h2 className="mt-3 max-w-4xl font-display text-4xl uppercase tracking-tight text-adko-white sm:text-6xl">
                Keep the performance. Expand the possibilities.
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-adko-white/80 sm:text-lg">
                Some moments need real actors and real cameras. Others benefit from digital
                environments, AI-generated elements or visual-effects enhancement. We identify the
                right blend for each project—helping teams explore creative possibilities while
                making practical production decisions.
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* 6. OUR SERVICES (EXACT ORDER 01-10) */}
        <ServicesShowcase />

        {/* 7. SELECTED WORKS / PORTFOLIO */}
        <WorkShowcase />

        {/* 8. HOW WE WORK / 6-STAGE PRODUCTION APPROACH + WHY WORK WITH US */}
        <section
          id="approach"
          className="border-t border-adko-ink/10 bg-adko-sand py-24 lg:py-32"
        >
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <ScrollReveal className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
                  How We Work · From First Conversation to Final Frame
                </p>
                <h2 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight text-adko-black sm:text-6xl">
                  Filmmaking first. The right technology second.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-adko-ink/75 lg:col-span-5 sm:text-base">
                Every project follows a creative and technical process shaped around its needs. We
                do not force every brief into the same AI workflow.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {APPROACH_STAGES.map((item, idx) => (
                <ScrollReveal key={item.stage} delayMs={idx * 55}>
                  <div className="h-full rounded-2xl border border-adko-ink/10 bg-adko-white p-6 transition-all hover:border-adko-amber">
                    <span className="inline-block rounded-full bg-adko-gold px-3 py-0.5 font-mono text-[11px] font-bold tracking-[0.14em] text-adko-black">
                      STAGE {item.stage}
                    </span>
                    <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-adko-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-adko-ink/75">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Why Work With Us (Brief Section 06) */}
            <div className="mt-14 rounded-3xl border border-adko-ink/10 bg-adko-white p-8 sm:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-adko-ink/10 pb-4">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-adko-muted uppercase">
                    Why Work With Us
                  </p>
                  <p className="mt-1 font-display text-2xl uppercase text-adko-black">
                    {ABOUT_COPY.belief}
                  </p>
                </div>
                <Link
                  href="/approach"
                  className="font-mono text-xs font-bold tracking-[0.12em] text-adko-black uppercase hover:underline"
                >
                  Full Production Approach →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {ABOUT_COPY.whyWorkWithUs.map((pillar) => (
                  <div key={pillar.title} className="border-l-2 border-adko-amber pl-4">
                    <h4 className="font-display text-lg uppercase text-adko-black">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-adko-ink/75">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. ALL 12 BRIEF FAQs */}
        <FaqAccordion />

        {/* 10. FLOATING FRAME CONVERSION BANNER + "SHOW US THE SCENE" FORM */}
        <section
          id="contact"
          className="relative overflow-hidden border-t border-adko-ink/10 bg-adko-bg py-24 lg:py-32"
        >
          <div className="mx-auto mb-16 max-w-[1320px] px-6 lg:px-10">
            <div className="relative flex flex-col items-center justify-center rounded-3xl border border-adko-ink/12 bg-adko-white px-6 py-16 text-center shadow-sm sm:py-20">
              <div className="pointer-events-none absolute left-6 top-6 hidden h-20 w-36 rounded-2xl bg-adko-bg p-3 text-left lg:block">
                <span className="font-mono text-[9px] font-bold text-adko-black uppercase">
                  Live Plate
                </span>
                <p className="mt-1 text-[10px] text-adko-muted">2.39:1 Set Extension</p>
              </div>
              <div className="pointer-events-none absolute right-6 top-6 hidden h-20 w-36 rounded-2xl bg-adko-amber/30 p-3 text-right lg:block">
                <span className="font-mono text-[9px] font-bold text-adko-black uppercase">
                  Hybrid
                </span>
                <p className="mt-1 text-[10px] text-adko-dark">Commercial Worlds</p>
              </div>
              <div className="pointer-events-none absolute bottom-6 left-6 hidden h-20 w-36 rounded-2xl bg-adko-dark p-3 text-left text-adko-white lg:block">
                <span className="font-mono text-[9px] font-bold text-adko-gold uppercase">
                  9:16 Vertical
                </span>
                <p className="mt-1 text-[10px] text-adko-white/75">Vertical Series</p>
              </div>
              <div className="pointer-events-none absolute bottom-6 right-6 hidden h-20 w-36 rounded-2xl bg-adko-bg p-3 text-right lg:block">
                <span className="font-mono text-[9px] font-bold text-adko-black uppercase">
                  Pipeline
                </span>
                <p className="mt-1 text-[10px] text-adko-muted">Continuity Systems</p>
              </div>

              <span className="rounded-full bg-adko-gold px-4 py-1 font-mono text-[11px] font-bold tracking-[0.16em] text-adko-black uppercase">
                Available for Productions
              </span>
              <h2 className="mt-5 max-w-3xl font-display text-4xl uppercase leading-none tracking-tight text-adko-black sm:text-6xl">
                Ready to bring your scene to life?
              </h2>
              <p className="mt-4 max-w-xl text-sm text-adko-ink/75">
                Share your script challenge, live-action footage stage, or visual world below.
              </p>
            </div>
          </div>

          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <SceneEnquiryForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
