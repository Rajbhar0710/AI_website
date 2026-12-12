import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import WorkShowcase from "@/components/WorkShowcase";
import BeforeAfterWipe from "@/components/BeforeAfterWipe";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Work | AI Hybrid Film Studio",
  description:
    "Selected works across Feature Film Support, Advertising, Hybrid Films, Microdramas, Workflow, Virtual Production and VFX.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />
      <main className="pt-20">
        <WorkShowcase />
        <section className="border-t border-adko-ink/10 bg-adko-white py-20">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <p className="mb-4 font-mono text-xs font-semibold tracking-[0.2em] text-adko-muted uppercase">
              Feature Film Integration Showcase
            </p>
            <BeforeAfterWipe />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
