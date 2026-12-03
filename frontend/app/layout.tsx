import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionSetup } from "@/components/motion";
import { brand } from "@/lib/content";
import "./globals.css";

const body = localFont({
  src: "./fonts/dm-sans.ttf",
  variable: "--font-body",
  display: "swap",
  weight: "100 1000",
});

const display = localFont({
  src: "./fonts/instrument-serif-italic.ttf",
  variable: "--font-display",
  display: "swap",
  style: "italic",
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — Daily Water Usage Monitor`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
};

export const viewport: Viewport = { themeColor: "#f3f0e6" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body id="top">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <MotionSetup />
      </body>
    </html>
  );
}
