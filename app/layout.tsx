import type React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Familjen_Grotesk, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const familjen = Familjen_Grotesk({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-familjen", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nilanjandeb.com"),
  title: {
    default: "Nilanjan Deb",
    template: "%s | Nilanjan Deb",
  },
  description:
    "Data engineer building scalable data platforms and AI-driven systems. Big Data, Spark, Kafka and distributed systems.",
  authors: [{ name: "Nilanjan Deb", url: "https://nilanjandeb.com" }],
  creator: "Nilanjan Deb",
  publisher: "Nilanjan Deb",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nilanjandeb.com",
    siteName: "Nilanjan Deb",
    title: "Nilanjan Deb - Data Engineer & Software Developer",
    description:
      "Experienced Data Engineer & Software Developer specializing in Big Data, AI-driven analytics, and scalable software solutions. Building the future with data.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nilanjan Deb - Data Engineer & Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nilanjan Deb - Data Engineer & Software Developer",
    description:
      "Experienced Data Engineer & Software Developer specializing in Big Data, AI-driven analytics, and scalable software solutions.",
    images: ["/og-image.jpg"],
    creator: "@nil1729",
  },
  alternates: {
    canonical: "https://nilanjandeb.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://nilanjandeb.com/#profilepage",
      url: "https://nilanjandeb.com",
      name: "Nilanjan Deb — Data Engineer & Software Developer",
      mainEntity: { "@id": "https://nilanjandeb.com/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://nilanjandeb.com/#person",
      name: "Nilanjan Deb",
      givenName: "Nilanjan",
      familyName: "Deb",
      url: "https://nilanjandeb.com",
      email: siteConfig.email,
      image: "https://nilanjandeb.com/og-image.jpg",
      description: "Data engineer building scalable data platforms and AI-driven systems. Big Data, Spark, Kafka and distributed systems.",
      jobTitle: "Data Engineer & Software Developer",
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "BITS Pilani",
        url: "https://www.bits-pilani.ac.in",
      },
      sameAs: [
        siteConfig.github,
        siteConfig.linkedin,
        siteConfig.twitter,
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://nilanjandeb.com/#website",
      url: "https://nilanjandeb.com",
      name: "Nilanjan Deb",
      publisher: { "@id": "https://nilanjandeb.com/#person" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${familjen.variable} ${plex.variable}`}>
      <head>
        <link rel='icon' href='/favicon.ico' sizes='any' />
        <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
        <link rel='manifest' href='/manifest.json' />
        <meta name='theme-color' content='#fbfcfe' media='(prefers-color-scheme: light)' />
        <meta name='theme-color' content='#13161d' media='(prefers-color-scheme: dark)' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
