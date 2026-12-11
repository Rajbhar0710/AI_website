"use client";

import { useState, FormEvent } from "react";
import { Upload, CheckCircle2, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/studioContent";

export default function SceneEnquiryForm() {
  const [projectType, setProjectType] = useState(SERVICES[0].title);
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isFeaturePriority = projectType === SERVICES[0].title;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Column: Direct Conversion Copy + WhatsApp & Email */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
            Start a Conversation
          </p>
          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.98] tracking-tight text-adko-black sm:text-6xl">
            What’s the scene you’re trying to create?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-adko-ink/80">
            Tell us about the film, the shot, the world or the production challenge. Let’s explore
            what’s possible together.
          </p>

          <div className="mt-8 rounded-2xl border border-adko-ink/10 bg-adko-white p-6 shadow-sm">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-adko-muted uppercase">
              Direct Production Desk
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-adko-ink/12 bg-adko-bg px-4 py-3 text-xs font-semibold text-adko-black transition-colors hover:border-adko-black hover:bg-adko-gold"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-adko-dark" />
                  WhatsApp Studio Producer
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>

              <a
                href="mailto:hello@aihybridfilmstudio.com"
                className="inline-flex items-center justify-between rounded-xl border border-adko-ink/12 bg-adko-bg px-4 py-3 text-xs font-semibold text-adko-black transition-colors hover:border-adko-black hover:bg-adko-gold"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-adko-dark" />
                  hello@aihybridfilmstudio.com
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-adko-muted">
          Every enquiry is reviewed by a creative producer—not an automated bot. Feature-film
          production-design enquiries are routed with priority.
        </p>
      </div>

      {/* Right Column: "Show Us The Scene" Form */}
      <div className="lg:col-span-7">
        {submitted ? (
          <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-adko-ink/15 bg-adko-white p-10 text-center shadow-lg">
            <CheckCircle2 className="h-12 w-12 text-adko-amber" />
            <h3 className="mt-4 font-display text-3xl uppercase text-adko-black">
              Scene Brief Received
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-adko-ink/75">
              Thank you. Your enquiry for{" "}
              <span className="font-semibold text-adko-black">{projectType}</span> has been logged
              {isFeaturePriority ? " under Feature-Film Priority Routing" : ""}. A producer will
              respond shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFileName(null);
              }}
              className="mt-6 rounded-full bg-adko-btn px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black"
            >
              Submit Another Scene
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-adko-ink/12 bg-adko-white p-6 shadow-lg sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-adko-ink/10 pb-4">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-adko-black uppercase">
                &ldquo;Show Us The Scene&rdquo; Enquiry
              </span>
              {isFeaturePriority && (
                <span className="rounded-full bg-adko-gold px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-adko-black uppercase">
                  Feature-Film Priority
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-adko-ink/15 bg-adko-bg px-4 py-2.5 text-sm text-adko-black placeholder:text-adko-muted/60 focus:border-adko-black focus:bg-adko-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                  Company / Role
                </label>
                <input
                  type="text"
                  placeholder="Director, Producer, Agency, Brand"
                  className="w-full rounded-xl border border-adko-ink/15 bg-adko-bg px-4 py-2.5 text-sm text-adko-black placeholder:text-adko-muted/60 focus:border-adko-black focus:bg-adko-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@production.com"
                  className="w-full rounded-xl border border-adko-ink/15 bg-adko-bg px-4 py-2.5 text-sm text-adko-black placeholder:text-adko-muted/60 focus:border-adko-black focus:bg-adko-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                  Production Stage
                </label>
                <select className="w-full rounded-xl border border-adko-ink/15 bg-adko-bg px-4 py-2.5 text-sm text-adko-black focus:border-adko-black focus:bg-adko-white focus:outline-none">
                  <option>Script / Development</option>
                  <option>Pre-Production</option>
                  <option>In Production / Footage Shot</option>
                  <option>Post-Production</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                Project Type
              </label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full rounded-xl border border-adko-ink/15 bg-adko-bg px-4 py-2.5 text-sm text-adko-black focus:border-adko-black focus:bg-adko-white focus:outline-none"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.slug} value={svc.title}>
                    {svc.number} | {svc.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                What does your scene need? *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe the scene, shot, world, or visual challenge you are trying to solve..."
                className="w-full rounded-xl border border-adko-ink/15 bg-adko-bg px-4 py-3 text-sm text-adko-black placeholder:text-adko-muted/60 focus:border-adko-black focus:bg-adko-white focus:outline-none"
              />
            </div>

            {/* Optional Reference Upload */}
            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-[0.12em] text-adko-muted uppercase">
                Optional Reference Upload (Script excerpt, still, or moodboard)
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-adko-ink/25 bg-adko-bg px-4 py-3 text-xs text-adko-ink transition-colors hover:border-adko-black hover:bg-adko-sand">
                <span className="inline-flex min-w-0 flex-1 items-center gap-2">
                  <Upload className="h-4 w-4 shrink-0 text-adko-dark" />
                  <span className="truncate">
                    {fileName ? fileName : "Attach PDF, PNG, JPG, or MP4 reference"}
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-adko-white px-3 py-1 font-mono text-[10px] font-bold uppercase text-adko-black">
                  Browse
                </span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.mp4,.mov"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
              </label>
            </div>

            {/* Consent & Privacy */}
            <label className="mt-5 flex items-start gap-2.5 text-xs text-adko-muted">
              <input
                type="checkbox"
                required
                className="mt-0.5 h-4 w-4 rounded border-adko-ink/30 accent-adko-black"
              />
              <span>
                I consent to the studio reviewing this project brief and any attached reference
                materials confidentially to respond to my enquiry.
              </span>
            </label>

            <button
              type="submit"
              className="adko-pill-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-adko-btn px-8 py-4 text-xs font-bold tracking-[0.14em] text-adko-white uppercase hover:bg-adko-black sm:w-auto"
            >
              START A CONVERSATION
              <ArrowUpRight className="h-4 w-4 text-adko-gold" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
