"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/studioContent";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-adko-ink/10 bg-adko-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight text-adko-black sm:text-6xl">
              Production Clarity.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-adko-ink/75 lg:col-span-5 sm:text-base">
            Direct answers for directors, producers, production designers and brand teams exploring
            live-action integration, hybrid filmmaking and AI production workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-adko-black bg-adko-sand"
                    : "border-adko-ink/12 bg-adko-bg hover:border-adko-ink/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                        isOpen
                          ? "bg-adko-gold text-adko-black"
                          : "bg-adko-white text-adko-ink"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-[15px] font-bold leading-snug tracking-[-0.01em] text-adko-black sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-adko-white text-adko-black">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-adko-ink/10 px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                    <p className="max-w-4xl text-sm leading-relaxed text-adko-ink/80 sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
