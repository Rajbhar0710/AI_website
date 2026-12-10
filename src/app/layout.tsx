import type { Metadata } from "next";
import { Anton, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AI Hybrid Film Studio | AI-Enhanced Filmmaking & Production",
  description:
    "A filmmaker-led studio for live-action, AI-enhanced worlds and cinematic production. Storytelling at its core. Technology at its edge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-adko-bg text-adko-ink antialiased selection:bg-adko-gold selection:text-adko-dark">
        {children}
      </body>
    </html>
  );
}
