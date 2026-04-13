import type { Metadata } from "next";
import { siteConfig } from "./site";

/** Produksiyada mütləq təyin edin: NEXT_PUBLIC_SITE_URL=https://sizin-domen.az */
export function getPublicSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  return "http://localhost:3000";
}

const titleDefault = `${siteConfig.name} — ${siteConfig.tagline} | Sumqayıt`;

/** Axtarış üçün təsvir (az + açar ifadələr, rus sorğuları üçün təbii sözlər) */
const description =
  "Cyber Tribe — Sumqayıt şəhərində premium oyun mərkəzi və kompüter klubu: 34 PC (Komfort/VIP), PS5, Bootcamp zonaları, qəlyan, menyü, kampaniyalar. Səməd Vurğun 130, 1-ci mikrorayon. Bron: WhatsApp. " +
  "Компьютерный клуб и киберспорт в Сумгаите (Сумгайыт), игровой зал, PS5.";

const keywords: string[] = [
  "Cyber Tribe",
  "Cyber Tribe Sumqayıt",
  "Sumqayıt oyun mərkəzi",
  "Sumqayıt kompüter klubu",
  "kompüтер klubu Sumqayıt",
  "компьютерный клуб Сумгайыт",
  "компьютерный клуб в Сумгаите",
  "игровой клуб Сумгайыт",
  "киберспорт Сумгайыт",
  "PS5 Sumqayıt",
  "PS5 Сумгайыт",
  "gaming center Azerbaijan",
  "cyber cafe Sumqayıt",
  "qəlyan oyun klubu",
  "Səməd Vurğun 130",
];

export function getRootMetadata(): Metadata {
  const base = getPublicSiteUrl();

  return {
    metadataBase: new URL(base),
    title: {
      default: titleDefault,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: base }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    formatDetection: {
      email: false,
      address: true,
      telephone: true,
    },
    openGraph: {
      type: "website",
      locale: "az_AZ",
      alternateLocale: ["ru_RU", "en_US"],
      url: base,
      siteName: siteConfig.name,
      title: titleDefault,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: "/",
      languages: {
        az: "/",
        "ru-RU": "/",
      },
    },
    category: "entertainment",
    other: {
      "geo.region": "AZ-SM",
      "geo.placename": "Sumqayıt",
      ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
        ? {
            "google-site-verification":
              process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          }
        : {}),
    },
  };
}

export function buildLocalBusinessJsonLd(): Record<string, unknown> {
  const url = getPublicSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": ["EntertainmentBusiness", "LocalBusiness"],
    "@id": `${url}/#organization`,
    name: siteConfig.name,
    alternateName: [
      "Cyber Tribe Gaming",
      "Cyber Tribe Sumqayıt",
      "Кибер Трайб Сумгайыт",
    ],
    description,
    url,
    telephone: siteConfig.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressLines[0],
      addressLocality: "Sumqayıt",
      addressRegion: "Sumqayıt",
      addressCountry: "AZ",
    },
    sameAs: [
      siteConfig.instagramUrl,
      siteConfig.tiktokUrl,
      siteConfig.discordUrl,
    ].filter(Boolean),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "23:59",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "06:00",
      },
    ],
    priceRange: "₼",
    publicAccess: true,
    knowsAbout: [
      "PC gaming",
      "PlayStation 5",
      "компьютерный клуб",
      "Sumqayıt oyun mərkəzi",
    ],
  };
}
