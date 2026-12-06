import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Martian_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./provider";
import { Nav } from "@/components/site/Nav";
import { Contact } from "@/components/site/Contact";
import { profile } from "@/data";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-martian",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const description =
  "Daniyal Safdar is an AI-native software engineer in Lahore who builds production web apps with React, Next.js and TypeScript, using AI every day to plan, write, debug and review them.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: `${profile.name}, ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  openGraph: {
    type: "website",
    title: `${profile.name}, ${profile.title}`,
    description,
    siteName: profile.name,
    images: [{ url: "/work/crawlty-desktop.jpg", width: 1368, height: 684, alt: "Crawlty, one of Daniyal’s projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name}, ${profile.title}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f5f7",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: profile.education.school,
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrument.variable} ${martian.variable}`}>
      <body id="top">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Providers>
          <Nav />
          <main id="content">{children}</main>
          <Contact />
        </Providers>
        <script
          type="application/ld+json"
          // Static, trusted data defined in this repo.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
