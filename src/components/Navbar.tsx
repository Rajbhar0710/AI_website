"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SERVICES } from "@/data/studioContent";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-adko-ink/10 bg-adko-white/95 py-3 shadow-sm backdrop-blur-md"
          : "bg-adko-white/95 py-4 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        {/* Studio Wordmark */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 font-display text-lg tracking-wide text-adko-black uppercase sm:gap-2.5 sm:text-xl"
        >
          <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-adko-amber transition-transform duration-300 group-hover:scale-125" />
          <span className="truncate">AI Hybrid Film Studio</span>
        </Link>

        {/* Exact 6-Item Navigation (ADKO Condensed Display Links) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return "hasDropdown" in item && item.hasDropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 font-display text-[15px] tracking-[0.04em] uppercase transition-colors ${
                    isActive
                      ? "text-adko-black underline decoration-adko-amber decoration-2 underline-offset-4"
                      : "text-adko-ink/85 hover:text-adko-black"
                  }`}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </Link>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full w-[840px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-4">
                    <div className="rounded-3xl border border-adko-ink/12 bg-adko-white p-6 shadow-2xl">
                      <div className="mb-4 flex items-center justify-between border-b border-adko-ink/10 pb-3">
                        <span className="font-mono text-xs font-bold tracking-[0.16em] text-adko-ink uppercase">
                          Services
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-adko-black underline decoration-adko-amber decoration-2 underline-offset-4 hover:text-adko-dark"
                        >
                          All Services
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {SERVICES.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className={`group/item flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                              svc.isFlagship
                                ? "border-adko-amber/60 bg-adko-amber/18 hover:border-adko-amber hover:bg-adko-amber/28 hover:shadow-sm"
                                : "border-adko-ink/10 bg-adko-bg/55 hover:border-adko-ink/25 hover:bg-adko-white hover:shadow-sm"
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-sans text-[14px] font-bold leading-snug tracking-[-0.01em] text-adko-black">
                                  {svc.title}
                                </p>
                                {svc.isFlagship ? (
                                  <span className="shrink-0 rounded-full bg-adko-black px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-adko-gold uppercase">
                                    Flagship
                                  </span>
                                ) : (
                                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-adko-muted opacity-0 transition-opacity group-hover/item:opacity-100" />
                                )}
                              </div>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-adko-ink/70">
                                {svc.scope}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`font-display text-[15px] tracking-[0.04em] uppercase transition-colors ${
                  isActive
                    ? "text-adko-black underline decoration-adko-amber decoration-2 underline-offset-4"
                    : "text-adko-ink/85 hover:text-adko-black"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* ADKO White Pill CTA with Warm #FEBD15 Bottom Underglow */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className="group relative inline-flex h-[44px] items-center justify-center rounded-full border border-adko-ink/12 border-b-adko-gold/80 bg-adko-white px-6 font-sans text-xs font-semibold tracking-[0.08em] text-adko-black uppercase shadow-[0_6px_18px_-4px_rgba(254,189,21,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-adko-gold hover:shadow-[0_10px_24px_-4px_rgba(254,189,21,0.65)]"
          >
            <span className="inline-flex items-center gap-2">
              START A PROJECT
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-full border border-adko-ink/20 bg-adko-white p-2 text-adko-black lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-adko-ink/10 bg-adko-white px-6 py-6 shadow-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) =>
              "hasDropdown" in item && item.hasDropdown ? (
                <div key={item.label} className="border-y border-adko-ink/10 py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-xl tracking-wide text-adko-black uppercase hover:text-adko-amber"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      aria-expanded={mobileServicesOpen}
                      aria-label="Toggle services list"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-adko-ink/15 bg-adko-bg text-adko-black"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {mobileServicesOpen && (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                            svc.isFlagship
                              ? "border-adko-amber/55 bg-adko-amber/20"
                              : "border-adko-ink/10 bg-adko-bg/70 hover:bg-adko-bg"
                          }`}
                        >
                          <span className="font-sans text-[13px] font-bold leading-snug text-adko-black">
                            {svc.title}
                          </span>
                          <span className="mt-1 line-clamp-1 text-xs text-adko-ink/70">
                            {svc.scope}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-xl tracking-wide text-adko-black uppercase hover:text-adko-amber"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-adko-btn px-5 py-3.5 text-xs font-bold tracking-[0.12em] text-adko-white uppercase"
            >
              START A PROJECT
              <ArrowUpRight className="h-4 w-4 text-adko-gold" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
