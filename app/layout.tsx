import "./globals.css";

import type { Metadata } from "next";
import { Inter, Noto_Sans_JP, Roboto_Mono } from "next/font/google";
import Script from "next/script";

import { ThemeProvider } from "@/components/ui/ThemeProvider";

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
    <html
      lang="en"
      className={`${fontSans.variable} ${fontJp.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh font-[var(--font-sans)] antialiased">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
        >{`(function(){try{var k='theme';var p=localStorage.getItem(k);var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var t=(p==='dark'||p==='light')?p:m;document.documentElement.dataset.theme=t;}catch(e){}})();`}</Script>
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
