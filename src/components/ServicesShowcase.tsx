import Link from "next/link";
import { ArrowUpRight, Film, Smartphone } from "lucide-react";
import { SERVICES, SUPPORTING_CAPABILITIES } from "@/data/studioContent";
import ScrollReveal from "@/components/ScrollReveal";

const SERVICE_VIDEOS = [
  "/media/reel-feature.mp4",
  "/media/reel-commercial.mp4",
  "/media/reel-creature.mp4",
  "/media/reel-microdrama.mp4",
  "/media/reel-workflow.mp4",
];

export default function ServicesShowcase() {
  const coreStackServices = SERVICES.slice(0, 5);
  const specialistServices = SERVICES.slice(5);

  return (
    <section id="services" className="border-t border-adko-ink/10 bg-adko-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* ADKO "Our expertise" Header */}
        <ScrollReveal>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
                Our Services · Exact Order 01 — 10
              </p>
              <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-tight text-adko-black sm:text-7xl">
                Our Expertise.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-adko-ink/75">
              Hover any capability card to reveal the live production reel underneath—leading with
              AI-enhanced production design for live-action films.
            </p>
          </div>
        </ScrollReveal>

        {/* ADKO EXACT SIGNATURE: Stacked 4-Layer Fan-Out Hover Cards (01 - 05) */}
        <div className="space-y-8">
          {coreStackServices.map((service, index) => {
            const videoSrc = SERVICE_VIDEOS[index % SERVICE_VIDEOS.length];
            const isFirst = service.isFlagship;

            return (
              <ScrollReveal key={service.slug} delayMs={index * 60}>
                <div
                  id={`service-${service.number}`}
                  className="group relative"
                  style={{ perspective: "1000px" }}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[184px] lg:group-hover:h-[372px]"
                  >
                    {/* Layer 4 (Deepest card peeking at bottom — ADKO card.is-fourth) */}
                    <div className="pointer-events-none absolute inset-x-6 bottom-0 z-[1] hidden h-[170px] rounded-2xl border border-adko-ink/10 bg-adko-sand transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-4 group-hover:scale-[0.97] lg:block" />

                    {/* Layer 3 (Third card — ADKO card.is-third) */}
                    <div className="pointer-events-none absolute inset-x-3 bottom-1 z-[2] hidden h-[175px] rounded-2xl border border-adko-ink/10 bg-adko-dark transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-2 group-hover:scale-[0.985] lg:block" />

                    {/* Layer 2 (Real Looping Video Card — ADKO card.is-second) */}
                    <div className="relative z-[3] mt-3 h-[210px] overflow-hidden rounded-2xl bg-adko-black shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:absolute lg:inset-x-0 lg:bottom-2 lg:mt-0 lg:h-[178px] lg:group-hover:h-[224px] lg:group-hover:translate-y-0">
                      <video
                        src={videoSrc}
                        className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                      <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-adko-white sm:left-6 sm:right-6">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-adko-gold uppercase sm:text-[11px]">
                          {service.tagline}
                        </span>
                        <span className="rounded-full bg-adko-white px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase">
                          {isFirst ? "DISCUSS YOUR FILM →" : "DISCOVER MORE →"}
                        </span>
                      </div>
                    </div>

                    {/* Layer 1 (Top Front Bar — ADKO card.is-first in #FFB703 Amber Gold or #EDECEB) */}
                    <div
                      className={`relative z-10 grid grid-cols-1 items-center gap-5 rounded-2xl border p-6 shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 sm:py-6 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[180px] lg:grid-cols-12 lg:group-hover:-translate-y-1 xl:px-10 ${
                        isFirst
                          ? "border-adko-black/15 bg-adko-amber text-adko-black"
                          : "border-adko-ink/12 bg-adko-bg text-adko-black group-hover:bg-adko-gold"
                      }`}
                    >
                      {/* Title Left */}
                      <div className="lg:col-span-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-adko-black px-3 py-0.5 font-mono text-xs font-bold text-adko-gold">
                            {service.number}
                          </span>
                          {isFirst && (
                            <span className="rounded-full bg-adko-white/85 px-3 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase">
                              Flagship Service
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold opacity-75">
                            {service.aspect === "9:16" ? (
                              <Smartphone className="h-3.5 w-3.5" />
                            ) : (
                              <Film className="h-3.5 w-3.5" />
                            )}
                            {service.aspect}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-2xl uppercase leading-[1.03] tracking-tight lg:text-[1.75rem] xl:text-[2.1rem]">
                          {service.title}
                        </h3>
                      </div>

                      {/* Description Middle */}
                      <div className="lg:col-span-5">
                        <p className="line-clamp-3 text-xs leading-relaxed text-adko-dark/85 sm:text-sm">
                          {service.description}
                        </p>
                      </div>

                      {/* Discover Action Right */}
                      <div className="flex items-center justify-between lg:col-span-2 lg:justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-adko-btn px-4 py-2.5 font-mono text-[10px] font-bold tracking-[0.13em] text-adko-white uppercase transition-colors group-hover:bg-adko-black xl:px-5 xl:text-[11px]">
                          DISCOVER MORE
                          <ArrowUpRight className="h-3.5 w-3.5 text-adko-gold" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* SERVICES 06 — 10 GRID */}
        <div className="mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-adko-ink/10 pb-3">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-adko-muted uppercase">
              Specialist Production &amp; Finishing Services (06 — 10)
            </span>
            <Link
              href="/services"
              className="font-mono text-xs font-bold tracking-[0.12em] text-adko-black uppercase hover:underline"
            >
              View Full Service Index →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {specialistServices.map((service) => (
              <article
                key={service.slug}
                id={`service-${service.number}`}
                className="group flex flex-col justify-between rounded-2xl border border-adko-ink/10 bg-adko-bg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-adko-amber hover:bg-adko-sand"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-adko-gold px-3 py-0.5 font-mono text-xs font-bold text-adko-black">
                      {service.number}
                    </span>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                      {service.aspect}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl uppercase leading-tight text-adko-black">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-adko-ink/80">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-adko-ink/70">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-adko-ink/10 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-adko-black uppercase transition-colors group-hover:text-adko-dark"
                  >
                    DISCOVER MORE
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}

            {/* Supporting Capabilities Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-adko-ink/15 bg-adko-dark p-6 text-adko-white">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-adko-gold uppercase">
                  Supporting Capabilities
                </span>
                <div className="mt-4 space-y-4">
                  {SUPPORTING_CAPABILITIES.map((cap) => (
                    <div key={cap.title} className="border-l-2 border-adko-gold pl-3">
                      <h4 className="font-display text-base uppercase tracking-wide text-adko-white">
                        {cap.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-adko-white/75">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
