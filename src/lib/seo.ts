import type { Metadata } from "next";
import type { Unit } from "@/lib/units";
import { unitHref } from "@/lib/units";

export const SITE_NAME = "ALLPRO Enerji";
export const SITE_LEGAL = "ALLPRO Enerji Sanayi Ticaret A.Ş.";

export function siteUrl() {
  return process.env.SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export function absoluteUrl(path: string) {
  return `${siteUrl()}${path}`;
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

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "tr_TR",
      type: "website",
      images: [{ url: absoluteUrl("/logo.png") }],
    },
  };
}

export function organizationJsonLd(contact?: {
  address: string;
  phone: string;
  email: string;
} | null) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_LEGAL,
    url: siteUrl(),
    logo: absoluteUrl("/logo.png"),
    email: contact?.email,
    telephone: contact?.phone ? `+90 ${contact.phone}` : undefined,
    address: contact?.address
      ? {
          "@type": "PostalAddress",
          streetAddress: contact.address,
          addressCountry: "TR",
        }
      : undefined,
  };
}
