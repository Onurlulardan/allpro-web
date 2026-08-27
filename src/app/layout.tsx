import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Source_Sans_3, Space_Grotesk } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: {
    default: `${SITE_NAME} | Endüstriyel Elektrik ve Otomasyon`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "ALLPRO Enerji",
    "endüstriyel elektrik",
    "otomasyon",
    "GES EPC",
    "trafo",
    "PLC",
    "SCADA",
    "Ümraniye",
    "İstanbul",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: "ALLPRO Enerji Sanayi Ticaret A.Ş.",
  category: "engineering",
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Endüstriyel Elektrik ve Otomasyon`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  other: {
    "geo.region": "TR-34",
    "geo.placename": "Ümraniye, İstanbul",
    "geo.position": "40.99970845;29.12743295",
    ICBM: "40.99970845, 29.12743295",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
