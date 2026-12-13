import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SiteShell } from "@/components/designs/site";
import "./globals.css";
import "./designs/systems.css";
import "./designs/layouts.css";
import "./atlas.css";

export const metadata: Metadata = {
  title: { default: "3P Trades | Enterprise AI & Data Engineering", template: "%s | 3P Trades" },
  description: "3P Trades builds enterprise AI agents that share context across tools. Explore workflow modernization, RAG, knowledge graphs, and agent governance in Captify.",
  icons: {
    icon: { url: "/designs/atlas.svg?v=orange", type: "image/svg+xml", sizes: "any" },
    apple: { url: "/designs/atlas-touch.png?v=orange", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteShell header={<Navbar />} footer={<Footer />}>{children}</SiteShell>
      </body>
    </html>
  );
}
