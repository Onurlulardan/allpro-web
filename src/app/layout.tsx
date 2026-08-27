import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Source_Sans_3, Space_Grotesk } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SITE_NAME } from "@/lib/seo";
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
  description:
    "ALLPRO Enerji, endüstriyel tesisler için elektrik mühendisliği, enerji altyapısı ve otomasyon çözümleri sunar.",
  icons: { icon: "/logo.png" },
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
