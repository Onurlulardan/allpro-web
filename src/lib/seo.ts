import type { Metadata } from "next";
import type { Unit } from "@/lib/units";
import { unitHref } from "@/lib/units";

export const SITE_NAME = "ALLPRO Enerji";
export const SITE_LEGAL = "ALLPRO Enerji Sanayi Ticaret A.Ş.";
export const SITE_DESCRIPTION =
  "ALLPRO Enerji, İstanbul Ümraniye merkezli endüstriyel elektrik mühendisliği, enerji altyapısı ve otomasyon çözümleri sunar.";

export const OFFICE = {
  streetAddress: "Altınşehir Mahallesi, Adile Sultan Sokak, No:1/3",
  addressLocality: "Ümraniye",
  addressRegion: "İstanbul",
  addressCountry: "TR",
  latitude: 40.99970845,
  longitude: 29.12743295,
} as const;

export type ContactPayload = {
  address: string;
  phone: string;
  email: string;
  mapLocation?: string;
  linkedinUrl?: string;
  whatsappUrl?: string;
} | null;

export function siteUrl() {
  return process.env.SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export function absoluteUrl(path: string) {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function parseGeo(mapLocation?: string) {
  const match = mapLocation?.match(/!2d(-?\d+\.?\d*)!3d(-?\d+\.?\d*)/);
  if (match) {
    return { longitude: Number(match[1]), latitude: Number(match[2]) };
  }
  return { latitude: OFFICE.latitude, longitude: OFFICE.longitude };
}

function telE164(phone?: string) {
  if (!phone) return undefined;
  const digits = phone.replace(/\D/g, "");
  if (!digits) return undefined;
  return digits.startsWith("90") ? `+${digits}` : `+90${digits}`;
}

export function pageMetadata({
  unit,
  title,
  description,
  path,
}: {
  unit: Unit;
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(unitHref(unit, path));
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "tr-TR": url },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "tr_TR",
      type: "website",
      images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export function siteJsonLd(
  contact: ContactPayload,
  page: { title: string; description: string; url: string },
) {
  const origin = siteUrl();
  const geo = parseGeo(contact?.mapLocation);
  const telephone = telE164(contact?.phone);
  const sameAs = [contact?.linkedinUrl, contact?.whatsappUrl].filter(Boolean) as string[];

  const organization = {
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    "@id": `${origin}/#org`,
    name: SITE_LEGAL,
    alternateName: [SITE_NAME, "ALLPRO Otomasyon"],
    url: origin,
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/og.png"),
    email: contact?.email,
    telephone,
    description: SITE_DESCRIPTION,
    foundingDate: "2023",
    areaServed: [
      { "@type": "Country", name: "Turkey" },
      { "@type": "AdministrativeArea", name: "İstanbul" },
    ],
    knowsAbout: [
      "Endüstriyel elektrik mühendisliği",
      "Enerji altyapısı",
      "GES EPC",
      "Trafo merkezleri",
      "Endüstriyel otomasyon",
      "PLC ve SCADA",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: OFFICE.streetAddress,
      addressLocality: OFFICE.addressLocality,
      addressRegion: OFFICE.addressRegion,
      addressCountry: OFFICE.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    hasMap: "https://maps.google.com/?q=40.99970845,29.12743295",
    sameAs,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: SITE_NAME,
        inLanguage: "tr-TR",
        publisher: { "@id": `${origin}/#org` },
      },
      {
        "@type": "WebPage",
        "@id": `${page.url}#webpage`,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: "tr-TR",
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#org` },
      },
    ],
  };
}
