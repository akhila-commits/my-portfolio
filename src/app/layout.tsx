import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { portfolio } from "@/data/portfolioData";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akhila-fernando.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolio.profile.displayName} | Data Science Undergraduate & Data Analyst`,
    template: `%s | ${portfolio.profile.displayName}`,
  },
  description:
    "Portfolio of Akhila Fernando: Data Science undergraduate at SLIIT, Assistant Data Analyst at HelaGo, and Founder of MarkTech. Power BI, Excel, Python, SQL and web development.",
  keywords: [
    "Akhila Fernando",
    "Data Analyst Sri Lanka",
    "Data Science SLIIT",
    "Power BI",
    "MarkTech",
    "Portfolio",
    "Kalutara",
  ],
  authors: [{ name: portfolio.profile.fullName, url: portfolio.links.github }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${portfolio.profile.displayName} Portfolio`,
    title: `${portfolio.profile.displayName} | Data Analyst & Founder of MarkTech`,
    description: "Data Science undergraduate, Data Analyst and Founder at MarkTech.",
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.profile.displayName} | Portfolio`,
    description: "Data Science undergraduate, Data Analyst and Founder at MarkTech.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0F" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.profile.fullName,
    alternateName: portfolio.profile.displayName,
    url: siteUrl,
    email: `mailto:${portfolio.contact.email}`,
    jobTitle: "Assistant Data Analyst",
    worksFor: { "@type": "Organization", name: "HelaGo (Pvt) Ltd" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sri Lanka Institute of Information Technology",
    },
    address: { "@type": "PostalAddress", addressLocality: "Kalutara", addressCountry: "LK" },
    sameAs: [portfolio.links.github, portfolio.links.marktech],
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
