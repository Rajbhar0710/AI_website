import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICES } from "@/data/studioContent";

const SERVICE_REEL_MEDIA: Record<string, string> = {
  "ai-enhanced-production-design": "/media/reel-feature.mp4",
  "ai-hybrid-advertising-commercial-films": "/media/reel-commercial.mp4",
  "ai-hybrid-films": "/media/reel-creature.mp4",
  "ai-microdramas-vertical-series": "/media/reel-microdrama.mp4",
  "ai-film-video-production-workflows": "/media/reel-workflow.mp4",
  "virtual-production-digital-environments": "/media/reel-feature.mp4",
  "ai-vfx-environment-enhancement": "/media/reel-creature.mp4",
  "fully-ai-generated-film-production": "/media/reel-workflow.mp4",
  "music-videos-cinematic-visual-content": "/media/reel-commercial.mp4",
  "corporate-explainer-brand-films": "/media/reel-workflow.mp4",
};

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found | AI Hybrid Film Studio" };
  }
  return {
    title: service.seoTitle,
    description: service.tagline + " " + service.scope,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.14em] text-adko-muted uppercase hover:text-adko-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services (01–10)
          </Link>

          {/* Header Card */}
          <div
            className={`mt-6 rounded-3xl p-6 shadow-lg sm:p-12 ${
              service.isFlagship
                ? "bg-adko-amber text-adko-black"
                : "border border-adko-ink/12 bg-adko-white text-adko-black"
            }`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-adko-black px-3.5 py-1 font-mono text-xs font-bold text-adko-gold">
                SERVICE {service.number}
              </span>
              {service.isFlagship && (
                <span className="rounded-full border border-adko-black/25 bg-adko-white/80 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                  Flagship Service
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium opacity-75">
                <Film className="h-3.5 w-3.5" />
                {service.aspect}
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-3xl uppercase leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-3 font-display text-xl uppercase tracking-wide opacity-85 sm:text-2xl">
              {service.tagline}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed opacity-85 sm:text-lg">
              {service.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="adko-pill-btn inline-flex items-center gap-2 rounded-full bg-adko-btn px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black"
              >
                {service.isFlagship ? "DISCUSS YOUR FILM" : "START A PROJECT"}
                <ArrowUpRight className="h-4 w-4 text-adko-gold" />
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-adko-black/25 bg-adko-white/80 px-6 py-3.5 font-mono text-xs font-bold tracking-[0.12em] uppercase hover:bg-adko-white"
              >
                EXPLORE OUR CAPABILITIES
              </Link>
            </div>
          </div>

          {/* What We Offer + Example */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-adko-ink/10 bg-adko-white p-8 lg:col-span-7">
              <p className="font-mono text-xs font-bold tracking-[0.16em] text-adko-muted uppercase">
                What We Offer
              </p>
              <ul className="mt-5 space-y-3">
                {service.whatWeOffer.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-adko-amber" />
                    <span className="text-adko-ink/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-5">
              {/* Visual Production Reel Preview */}
              <div className="overflow-hidden rounded-3xl border border-adko-ink/12 bg-adko-black p-5 text-adko-white shadow-lg">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-adko-gold uppercase">
                    Visual Example · {service.aspect}
                  </span>
                  <span className="font-mono text-[10px] text-adko-white/70 uppercase">
                    Service {service.number}
                  </span>
                </div>
                <div
                  className={
                    service.aspect === "9:16"
                      ? "mx-auto aspect-[9/16] max-w-[230px] overflow-hidden rounded-2xl border border-adko-white/15 bg-adko-black"
                      : "aspect-video w-full overflow-hidden rounded-2xl border border-adko-white/15 bg-adko-black"
                  }
                >
                  <video
                    src={SERVICE_REEL_MEDIA[service.slug] ?? "/media/reel-feature.mp4"}
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                </div>
              </div>

              {service.example && (
                <div className="rounded-3xl bg-adko-dark p-8 text-adko-white">
                  <p className="font-mono text-xs font-bold tracking-[0.16em] text-adko-gold uppercase">
                    Production Example
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-adko-white/85">
                    {service.example}
                  </p>
                </div>
              )}

              {service.keyMessage && (
                <div className="rounded-3xl border border-adko-ink/12 bg-adko-sand p-8">
                  <p className="font-mono text-xs font-bold tracking-[0.16em] text-adko-muted uppercase">
                    Key Message for Filmmakers
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-adko-black">
                    {service.keyMessage}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* How We Work */}
          {service.howWeWork && (
            <div className="mt-10 rounded-3xl border border-adko-ink/10 bg-adko-white p-8 sm:p-10">
              <p className="font-mono text-xs font-bold tracking-[0.16em] text-adko-muted uppercase">
                How We Work
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {service.howWeWork.map((step, i) => (
                  <div key={step} className="rounded-2xl bg-adko-bg p-5">
                    <span className="inline-block rounded-full bg-adko-gold px-2.5 py-0.5 font-mono text-[11px] font-bold text-adko-black">
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-adko-ink/85">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
