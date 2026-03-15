import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "What If | A Speculative Timeline",
  description: "A cinematic journey through 100 years of hypothetical history.",
};

import CinematicCursor from "@/components/CinematicCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ebGaramond.variable} ${inter.variable} antialiased`}
      >
        <CinematicCursor />
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
