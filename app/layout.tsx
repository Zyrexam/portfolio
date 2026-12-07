import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { GITHUB, LEETCODE, LINKEDIN, MEDIUM, TWITTER } from "@/lib/links";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const description =
  "Software engineer (IIT Jodhpur '26) building reliable backend systems, durable workflows, and applied AI. Go, Java, Rust, and Python.";

export const viewport: Viewport = {
  themeColor: "#dccdaf",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mohitkumar-six.vercel.app"),
  title: {
    default: "Mohit Kumar — Backend and distributed systems",
    template: "%s | Mohit Kumar",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Mohit Kumar — Backend and distributed systems",
    description,
    type: "profile",
    locale: "en_IN",
    siteName: "Mohit Kumar",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Kumar — Backend and distributed systems",
    description,
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohit Kumar",
  jobTitle: "Software Engineer",
  alumniOf: "IIT Jodhpur",
  url: "https://mohitkumar-six.vercel.app",
  sameAs: [GITHUB, LINKEDIN, TWITTER, LEETCODE, MEDIUM],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plex.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-background"
        >
          Skip to content
        </a>
        <div className="shell flex min-h-screen flex-col">
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
