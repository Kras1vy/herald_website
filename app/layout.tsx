import "./globals.css";
import "./experience.css";
import "./audiences.css";
import "./readability.css";
import type { Metadata } from "next";
import { Manrope, Roboto_Mono } from "next/font/google";

const fontSans = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const fontMono = Roboto_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });
export const metadata: Metadata = {
  title: "Herald — Credit, in clear view",
  description:
    "Connected credit intelligence for banks. A clearer financial workspace for companies.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
