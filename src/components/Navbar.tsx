"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SERVICES } from "@/data/studioContent";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-adko-ink/10 bg-adko-white/95 py-3 shadow-sm backdrop-blur-md"
          : "bg-adko-bg/85 py-4 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-10">
        {/* Studio Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-xl tracking-wide text-adko-black uppercase"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-adko-amber transition-transform duration-300 group-hover:scale-125" />
          <span>AI Hybrid Film Studio</span>
        </Link>

        {/* Exact 6-Item Navigation */}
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
                  className={`flex items-center gap-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "text-adko-black underline decoration-adko-amber decoration-2 underline-offset-4"
                      : "text-adko-ink/80 hover:text-adko-black"
                  }`}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </Link>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-4">
                    <div className="rounded-2xl border border-adko-ink/10 bg-adko-white p-4 shadow-2xl">
                      <div className="mb-2 flex items-center justify-between border-b border-adko-ink/10 pb-2">
                        <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-adko-muted uppercase">
                          Production Capabilities (01–10)
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="text-[11px] font-semibold tracking-wider text-adko-black underline decoration-adko-amber decoration-2 underline-offset-4"
                        >
                          All Services
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 gap-1">
                        {SERVICES.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className={`flex items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-adko-bg ${
                              svc.isFlagship
                                ? "border border-adko-amber/40 bg-adko-amber/20"
                                : ""
                            }`}
                          >
                            <span className="pt-0.5 font-mono text-xs font-bold text-adko-dark">
                              {svc.number}
                            </span>
                            <div>
                              <p className="text-xs font-semibold leading-snug text-adko-black">
                                {svc.title}
                              </p>
                              <p className="line-clamp-1 text-[11px] text-adko-muted">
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
                className={`text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? "text-adko-black underline decoration-adko-amber decoration-2 underline-offset-4"
                    : "text-adko-ink/80 hover:text-adko-black"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* ADKO White Pill CTA with Blurred #FEBD15 Amber Glow Border */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className="group relative inline-flex h-[46px] items-center justify-center overflow-hidden rounded-full p-[2px] shadow-sm"
          >
            <span className="adko-nav-glow absolute -inset-4 rounded-full bg-[conic-gradient(from_0deg,_#edeceb_0%,_#febd15_35%,_#ffb703_55%,_#edeceb_100%)] blur-[3px]" />
            <span className="relative inline-flex h-full items-center gap-2 rounded-full bg-adko-white px-6 text-xs font-bold tracking-[0.1em] text-adko-black uppercase transition-colors duration-300 group-hover:bg-adko-gold">
              START A PROJECT
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-full border border-adko-ink/20 bg-adko-white p-2 text-adko-black lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-adko-ink/10 bg-adko-white px-6 py-6 shadow-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-xl tracking-wide text-adko-black uppercase hover:text-adko-amber"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-adko-btn px-5 py-3 text-xs font-bold tracking-[0.12em] text-adko-white uppercase"
            >
              START A PROJECT
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
