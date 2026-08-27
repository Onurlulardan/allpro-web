import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { unitHref, type Unit } from "@/lib/units";

const paths = ["/", "/hakkimizda", "/hizmetler", "/projeler", "/referanslar", "/iletisim"];
const units: Unit[] = ["energy", "automation"];

export default function sitemap(): MetadataRoute.Sitemap {
  return units.flatMap((unit) =>
    paths.map((path) => ({
      url: absoluteUrl(unitHref(unit, path)),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
  );
}
