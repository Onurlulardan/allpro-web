export const UNITS = ["energy", "automation"] as const;
export type Unit = (typeof UNITS)[number];

export function isUnit(value: string | undefined): value is Unit {
  return value === "energy" || value === "automation";
}

export function unitPrefix(unit: Unit) {
  return unit === "automation" ? "/otomasyon" : "";
}

export function unitHref(unit: Unit, path = "/") {
  const prefix = unitPrefix(unit);
  if (path === "/") return prefix || "/";
  return `${prefix}${path}`;
}

export function unitLabel(unit: Unit) {
  return unit === "automation" ? "Otomasyon" : "Enerji";
}

export function unitBrand(unit: Unit) {
  return unit === "automation" ? "ALLPRO Otomasyon" : "ALLPRO Enerji";
}

export const NAV_ITEMS = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/projeler", label: "Projeler" },
  { href: "/referanslar", label: "Referanslar" },
] as const;
