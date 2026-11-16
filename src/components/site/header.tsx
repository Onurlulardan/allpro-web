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

function phoneHref(phone?: string | null) {
  if (!phone) return null;
  return `tel:+90${phone.replace(/\D/g, "")}`;
}

export function Header({ unit, phone }: { unit: Unit; phone?: string | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = restPath(pathname);
  const tel = phoneHref(phone);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-surface-overlay/80 backdrop-blur-xl">
      <div className="flex h-20 items-center gap-5 px-5 md:px-10 lg:px-16">
        <Link href={unitHref(unit, "/")} className="shrink-0" aria-label="Ana sayfa">
          <BrandLogo priority />
        </Link>
        <UnitToggle unit={unit} className="hidden sm:inline-flex" />
        <nav className="ml-auto hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={unitHref(unit, item.href)}
                className={cn(
                  "relative py-1 text-[13px] text-white/60 transition-colors duration-200 hover:text-white",
                  "after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-200 hover:after:scale-x-100",
                  active && "text-white after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {tel && phone ? (
            <a
              href={tel}
              className="hidden text-[13px] text-white/50 transition-colors hover:text-white xl:inline"
            >
              +90 {phone}
            </a>
          ) : null}
          <Link href={unitHref(unit, "/iletisim")} className="btn-gold h-10 px-5">
            İletişim
          </Link>
        </nav>
        <button
          type="button"
          className="ml-auto text-white/80 lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <div className="space-y-5 border-t border-white/[0.08] px-5 py-6 lg:hidden">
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
          {tel && phone ? (
            <a href={tel} className="block text-sm text-white/55">
              +90 {phone}
            </a>
          ) : null}
          <Link
            href={unitHref(unit, "/iletisim")}
            className="btn-gold"
            onClick={() => setOpen(false)}
          >
            İletişim
          </Link>
        </div>
      ) : null}
    </header>
  );
}
