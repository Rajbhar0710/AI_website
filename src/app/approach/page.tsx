import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { ABOUT_COPY, APPROACH_STAGES } from "@/data/studioContent";

export const metadata: Metadata = {
  title: "Our Approach & FAQ | AI Hybrid Film Studio",
  description:
    "From the first conversation to the final frame: our 6-stage production approach and filmmaker FAQ.",
};

export default function ApproachPage() {
  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />

      <main className="pt-32">
        <section className="mx-auto max-w-[1320px] px-6 pb-20 lg:px-10">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
            Our Production Approach
          </p>
          <h1 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-tight text-adko-black sm:text-6xl lg:text-7xl">
            From the first conversation to the final frame.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-adko-ink/80 sm:text-lg">
            Filmmaking first. The right technology second. Every project follows a creative and
            technical process shaped around its needs.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {APPROACH_STAGES.map((item) => (
              <div
                key={item.stage}
                className="rounded-2xl border border-adko-ink/10 bg-adko-white p-7 shadow-xs"
              >
                <span className="inline-block rounded-full bg-adko-gold px-3 py-0.5 font-mono text-[11px] font-bold tracking-[0.14em] text-adko-black">
                  STAGE {item.stage}
                </span>
                <h2 className="mt-4 font-display text-2xl uppercase tracking-wide text-adko-black">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-adko-ink/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Why Work With Us */}
          <div className="mt-16 rounded-3xl bg-adko-dark p-8 text-adko-white sm:p-12">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-gold uppercase">
              Why Work With Us
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ABOUT_COPY.whyWorkWithUs.map((pillar) => (
                <div key={pillar.title} className="border-l-2 border-adko-gold pl-4">
                  <h3 className="font-display text-xl uppercase text-adko-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-adko-white/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqAccordion />
      </main>

      <Footer />
    </div>
  );
}
