import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ABOUT_COPY } from "@/data/studioContent";

export const metadata: Metadata = {
  title: "About Us | AI Hybrid Film Studio",
  description:
    "Where filmmaking meets the next generation of production. Storytelling comes first. Technology follows.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />

      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
            About Us · Filmmaker-Led Studio
          </p>
          <h1 className="mt-4 max-w-5xl font-display text-4xl uppercase leading-[0.95] tracking-tight text-adko-black sm:text-6xl lg:text-7xl">
            {ABOUT_COPY.headline}
          </h1>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 text-base leading-relaxed text-adko-ink/85 lg:col-span-7 sm:text-lg">
              {ABOUT_COPY.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-adko-amber p-8 text-adko-black shadow-md">
                <p className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                  Our Belief
                </p>
                <p className="mt-2 font-display text-3xl uppercase leading-tight">
                  {ABOUT_COPY.belief}
                </p>
              </div>

              <div className="rounded-3xl bg-adko-dark p-8 text-adko-white shadow-md">
                <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-adko-gold uppercase">
                  Our Vision
                </p>
                <p className="mt-2 text-base leading-relaxed text-adko-white/85">
                  {ABOUT_COPY.vision}
                </p>
              </div>
            </div>
          </div>

          {/* Why Work With Us */}
          <div className="mt-20 rounded-3xl border border-adko-ink/10 bg-adko-white p-8 sm:p-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-adko-ink/10 pb-5">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-adko-muted uppercase">
                  Why Work With Us
                </p>
                <h2 className="mt-2 font-display text-4xl uppercase text-adko-black">
                  Story, Performance &amp; Production Realism.
                </h2>
              </div>
              <Link
                href="/contact"
                className="adko-pill-btn inline-flex items-center gap-2 rounded-full bg-adko-btn px-6 py-3 text-xs font-bold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black"
              >
                START A PROJECT
                <ArrowUpRight className="h-4 w-4 text-adko-gold" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ABOUT_COPY.whyWorkWithUs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-adko-ink/10 bg-adko-bg p-6"
                >
                  <h3 className="font-display text-xl uppercase text-adko-black">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-adko-ink/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
