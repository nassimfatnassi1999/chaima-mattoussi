import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import { dict, profile, type Lang } from "@/lib/content";
import "../app/globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", weight: ["400", "500", "700", "800"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500"] });

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : profile.siteUrl;

// Runs before first paint so the stored theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef2f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1d23" },
  ],
};

export function metadataFor(lang: Lang): Metadata {
  const { meta } = dict[lang];
  const path = lang === "fr" ? "/" : "/en";
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: profile.name }],
    keywords: ["Cloud", "DevOps", "DevSecOps", "Cybersécurité", "Azure", "Terraform", "Ansible", "Kubernetes", "Wazuh", profile.name],
    alternates: { canonical: path, languages: { fr: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "profile",
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: profile.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export function RootHtml({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: dict[lang].hero.title,
    email: `mailto:${profile.email}`,
    url: siteUrl,
    sameAs: [profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Ariana", addressCountry: "TN" },
    alumniOf: ["CY Tech", "ESPRIT", "ISSAT"],
  };
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
