import Link from "next/link";
import { SERVICES } from "@/data/studioContent";

export default function Footer() {
  return (
    <footer className="bg-adko-gold pt-16 pb-8 text-adko-black">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-2xl uppercase tracking-wide text-adko-black"
            >
              AI Hybrid Film Studio
            </Link>
            <p className="mt-3 max-w-sm text-sm font-medium leading-relaxed text-adko-dark/85">
              A filmmaker-led studio for live-action, AI-enhanced worlds and cinematic production.
              Storytelling comes first. Technology follows.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs font-bold uppercase">
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-adko-black/25 bg-adko-white/75 px-4 py-2 text-adko-black hover:bg-adko-black hover:text-adko-gold"
              >
                WhatsApp
              </a>
              <a
                href="mailto:hello@aihybridfilmstudio.com"
                className="rounded-full border border-adko-black/25 bg-adko-white/75 px-4 py-2 text-adko-black hover:bg-adko-black hover:text-adko-gold"
              >
                Email Desk
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-adko-dark uppercase">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-adko-black">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:underline">
                  All Services (01–10)
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:underline">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:underline">
                  Our Approach &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-adko-dark uppercase">
              Priority Capabilities
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-adko-black">
              {SERVICES.slice(0, 5).map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className="hover:underline">
                    {svc.number} · {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ADKO SIGNATURE: Giant Edge-to-Edge Anton Wordmark */}
        <div className="overflow-hidden border-y border-adko-black/20 py-5 text-center sm:py-6">
          <p className="whitespace-nowrap font-display text-[8.4vw] uppercase leading-[0.88] tracking-tight text-adko-black sm:text-[7.5vw]">
            AI HYBRID FILM STUDIO
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 font-mono text-[11px] font-bold tracking-[0.12em] text-adko-dark uppercase sm:flex-row">
          <p>Storytelling at its core · Technology at its edge</p>
          <Link
            href="/contact"
            className="rounded-full bg-adko-black px-5 py-2 text-adko-gold transition-transform hover:scale-105"
          >
            Start a Project →
          </Link>
        </div>

        <p className="mt-4 text-center text-[11px] leading-relaxed text-adko-dark/75 sm:text-left">
          All project concepts, partner workflows, and AI-assisted likeness or visual assets are
          executed strictly with client permissions and rights-cleared materials.
        </p>
      </div>
    </footer>
  );
}
