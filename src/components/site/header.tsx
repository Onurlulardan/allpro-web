"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, type Unit, unitHref } from "@/lib/units";
import { BrandLogo } from "@/components/site/brand-logo";
import { UnitToggle } from "@/components/site/unit-toggle";
import { cn } from "@/lib/utils";

function restPath(pathname: string) {
  return pathname.startsWith("/otomasyon")
    ? pathname.slice("/otomasyon".length) || "/"
    : pathname || "/";
}

export function Header({ unit }: { unit: Unit }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = restPath(pathname);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080c11]/90 backdrop-blur-md">
      <div className="flex h-[72px] items-center gap-4 px-4 md:px-8 lg:px-10">
        <Link href={unitHref(unit, "/")} className="shrink-0" aria-label="Ana sayfa">
          <BrandLogo priority />
        </Link>
        <UnitToggle unit={unit} className="hidden sm:inline-flex" />
        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={unitHref(unit, item.href)}
                className={cn(
                  "text-sm",
                  active ? "text-gold" : "text-white/70 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={unitHref(unit, "/iletisim")}
            className="inline-flex h-10 items-center bg-gold px-4 text-sm font-semibold text-navy"
          >
            İletişim
          </Link>
        </nav>
        <button
          type="button"
          className="ml-auto lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <div className="space-y-4 border-t border-white/10 px-4 py-5 lg:hidden">
          <UnitToggle unit={unit} className="sm:hidden" />
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={unitHref(unit, item.href)}
              className="block text-base text-white/85"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={unitHref(unit, "/iletisim")}
            className="inline-flex h-11 items-center bg-gold px-4 text-sm font-semibold text-navy"
            onClick={() => setOpen(false)}
          >
            İletişim
          </Link>
        </div>
      ) : null}
    </header>
  );
}
