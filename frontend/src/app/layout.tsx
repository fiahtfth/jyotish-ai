import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Jyotish AI — Vedic Astrologer",
  description: "A human-like Vedic astrologer that verifies its method against your past before reading your future.",
};

// self-hosted so Hindi renders on devices without a Devanagari system font;
// its unicode-range keeps Latin text on the system UI font
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={devanagari.variable} suppressHydrationWarning>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
