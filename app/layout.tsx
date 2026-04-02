import "./globals.css";

import type { Metadata } from "next";
import { IBM_Plex_Sans, Instrument_Serif, Noto_Sans_JP, Roboto_Mono } from "next/font/google";
import Script from "next/script";

import { ThemeProvider } from "@/components/ui/ThemeProvider";

const fontSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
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
    <html
      lang="en"
      className={`${fontSans.variable} ${fontSerif.variable} ${fontJp.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh font-[var(--font-sans)] antialiased">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
        >{`(function(){try{var k='theme';var p=localStorage.getItem(k);var t=(p==='dark'||p==='light')?p:'dark';document.documentElement.dataset.theme=t;}catch(e){}})();`}</Script>
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
