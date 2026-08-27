import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { AboutView } from "@/components/site/about-view";
import { ContactView } from "@/components/site/contact-view";
import { HomeView } from "@/components/site/home-view";
import { ProjectsView } from "@/components/site/projects-view";
import { ReferencesView } from "@/components/site/references-view";
import { ServicesView } from "@/components/site/services-view";
import { getHomeData } from "@/db/queries";
import { pageMetadata, siteJsonLd, absoluteUrl } from "@/lib/seo";
import { type Unit, unitHref } from "@/lib/units";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

const PAGES = {
  home: {
    path: "/",
    title: (unit: Unit) =>
      unit === "automation"
        ? "Endüstriyel Otomasyon"
        : "Endüstriyel Elektrik Mühendisliği",
    description: (unit: Unit) =>
      unit === "automation"
        ? "ALLPRO Otomasyon: üretim hatları için tasarım, programlama, imalat ve devreye alma."
        : "ALLPRO Enerji: endüstriyel elektrik mühendisliği, trafo, GES ve enerji altyapısı.",
  },
  hakkimizda: {
    path: "/hakkimizda",
    title: () => "Hakkımızda",
    description: () =>
      "ALLPRO Enerji Sanayi Ticaret A.Ş. — 2023 kuruluşlu endüstriyel mühendislik firması.",
  },
  hizmetler: {
    path: "/hizmetler",
    title: () => "Hizmetler",
    description: () =>
      "Elektrik taahhüt, elektrifikasyon, GES EPC, otomasyon ve saha hizmetleri.",
  },
  projeler: {
    path: "/projeler",
    title: () => "Projeler",
    description: () => "ALLPRO tarafından tamamlanan enerji ve otomasyon projeleri.",
  },
  referanslar: {
    path: "/referanslar",
    title: () => "Referanslar",
    description: () => "ALLPRO Enerji referansları ve iş ortakları.",
  },
  iletisim: {
    path: "/iletisim",
    title: () => "İletişim",
    description: () => "ALLPRO Enerji iletişim formu, adres ve telefon.",
  },
} as const;

type PageKey = keyof typeof PAGES;

function parseSlug(slug?: string[]) {
  const parts = slug ?? [];
  let unit: Unit = "energy";
  let rest = parts;
  if (parts[0] === "otomasyon") {
    unit = "automation";
    rest = parts.slice(1);
  }
  const key = (rest[0] ?? "home") as PageKey;
  if (rest.length > 1 || !(key in PAGES)) return null;
  return { unit, key };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const parsed = parseSlug((await params).slug);
  if (!parsed) return {};
  const page = PAGES[parsed.key];
  return pageMetadata({
    unit: parsed.unit,
    title: page.title(parsed.unit),
    description: page.description(parsed.unit),
    path: page.path,
  });
}

export default async function SitePage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const parsed = parseSlug((await params).slug);
  if (!parsed) notFound();

  const data = await getHomeData(parsed.unit);
  const page = PAGES[parsed.key];
  const jsonLd = siteJsonLd(data.contact ?? null, {
    title: page.title(parsed.unit),
    description: page.description(parsed.unit),
    url: absoluteUrl(unitHref(parsed.unit, page.path)),
  });
  const view = {
    home: <HomeView unit={parsed.unit} data={data} />,
    hakkimizda: <AboutView unit={parsed.unit} data={data} />,
    hizmetler: <ServicesView unit={parsed.unit} data={data} />,
    projeler: <ProjectsView unit={parsed.unit} data={data} />,
    referanslar: <ReferencesView unit={parsed.unit} data={data} />,
    iletisim: <ContactView unit={parsed.unit} data={data} />,
  }[parsed.key];

  return (
    <div className="site-public flex min-h-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <Header unit={parsed.unit} phone={data.contact?.phone} />
      <main className="flex-1">{view}</main>
      <Footer unit={parsed.unit} />
    </div>
  );
}
