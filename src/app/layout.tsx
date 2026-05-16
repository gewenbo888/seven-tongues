import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://seven-tongues.psyverse.fun"),
  title: "Seven Tongues — The Languages of the Senses | 七语：感官的语言",
  description:
    "A taxonomy of every language humans speak, sorted by the sensory channel it travels on. Seven channels — vision, hearing, touch, taste, smell, body, cortex — and the physics that decides what tongues can grow there. Bilingual EN / 中文.",
  keywords: [
    "languages of the senses",
    "sensory languages",
    "seven tongues",
    "七语",
    "感官的语言",
    "taxonomy of languages",
    "linguistic anthropology",
    "sign language",
    "music as language",
    "Braille",
    "Morse code",
    "Brownian motion language",
    "olfactory language",
    "haptic language",
    "Psyverse",
    "Gewenbo",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Seven Tongues · 七语 — The Languages of the Senses" }],
    title: "Seven Tongues — The Languages of the Senses",
    description:
      "How many languages do you actually speak? Music, math, design, body language, code — every tongue rides a sensory channel. A bilingual taxonomy of all of them.",
    url: "https://seven-tongues.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Seven Tongues — The Languages of the Senses",
    description:
      "A taxonomy of every language humans speak, sorted by the sensory channel it travels on. Bilingual.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#07060a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        <Script id="ld-json" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Seven Tongues",
            alternateName: "七语",
            description:
              "A bilingual taxonomy of every language humans speak, sorted by sensory channel.",
            url: "https://seven-tongues.psyverse.fun/",
            inLanguage: ["en", "zh-CN"],
            author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
            publisher: {
              "@type": "Organization",
              name: "Psyverse",
              url: "https://psyverse.fun/",
            },
          })}
        </Script>
      </body>
    </html>
  );
}
