"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { type Unit, unitHref } from "@/lib/units";

export function UnitToggle({
  unit,
  className,
}: {
  unit: Unit;
  className?: string;
}) {
  const pathname = usePathname();
  const rest = pathname.startsWith("/otomasyon")
    ? pathname.slice("/otomasyon".length) || "/"
    : pathname || "/";

  return (
    <div
      className={cn(
        "inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1",
        className,
      )}
      role="navigation"
      aria-label="İş birimi"
    >
      <Link
        href={rest === "/" ? "/" : rest}
        className={cn(
          "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
          unit === "energy" ? "bg-gold text-navy" : "text-white/55 hover:text-white",
        )}
      >
        Enerji
      </Link>
      <Link
        href={unitHref("automation", rest)}
        className={cn(
          "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
          unit === "automation"
            ? "bg-gold text-navy"
            : "text-white/55 hover:text-white",
        )}
      >
        Otomasyon
      </Link>
    </div>
  );
}
