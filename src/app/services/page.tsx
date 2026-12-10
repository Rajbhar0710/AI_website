import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ServicesShowcase from "@/components/ServicesShowcase";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | AI Hybrid Film Studio",
  description:
    "Ten specialist production services leading with AI-Enhanced Production Design for Live-Action Films.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-adko-bg text-adko-ink">
      <Navbar />
      <main className="pt-20">
        <ServicesShowcase />
      </main>
      <Footer />
    </div>
  );
}
