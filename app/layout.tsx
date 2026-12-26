import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { GITHUB, LEETCODE, LINKEDIN, MEDIUM, TWITTER } from "@/lib/links";
import { SITE_URL } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Software engineer (IIT Jodhpur '26) building reliable backend systems, durable workflows, and applied AI. Go, Java, Rust, and Python.";

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohit Kumar — Backend and distributed systems",
    template: "%s | Mohit Kumar",
  },
  description,
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohit Kumar",
  jobTitle: "Software Engineer",
  alumniOf: "IIT Jodhpur",
  url: SITE_URL,
  sameAs: [GITHUB, LINKEDIN, TWITTER, LEETCODE, MEDIUM],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${caveat.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body id="top" className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
        >
          Skip to content
        </a>

        <div className="site-frame relative flex min-h-screen flex-col">
          <Header />
          <main id="main" tabIndex={-1} className="shell flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>

        <ScrollReveal />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
