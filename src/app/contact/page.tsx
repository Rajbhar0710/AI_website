import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SceneEnquiryForm from "@/components/SceneEnquiryForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact & Start a Project | AI Hybrid Film Studio",
  description:
    "Show us the scene: share your screenplay challenge, live-action plate, or commercial world brief.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <SceneEnquiryForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
