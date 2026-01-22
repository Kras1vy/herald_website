import "./globals.css";

import type { Metadata } from "next";
import { Inter, Noto_Sans_JP, Roboto_Mono } from "next/font/google";

const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const fontJp = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jp",
});

const fontMono = Roboto_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Herald — Corporate Credit Monitoring",
  description:
    "Herald provides bank-grade software for continuous monitoring of corporate credit risk — from underwriting to portfolio and reporting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontJp.variable} ${fontMono.variable}`}>
      <body className="min-h-dvh font-[var(--font-sans)] antialiased">{children}</body>
    </html>
  );
}
