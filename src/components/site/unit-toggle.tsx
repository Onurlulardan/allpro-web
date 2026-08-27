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
      className={cn("inline-flex rounded-md bg-white/8 p-1", className)}
      role="navigation"
      aria-label="İş birimi"
    >
      <Link
        href={rest === "/" ? "/" : rest}
        className={cn(
          "rounded-sm px-3 py-1.5 text-sm font-medium",
          unit === "energy" ? "bg-gold text-navy" : "text-white/70 hover:text-white",
        )}
      >
        Enerji
      </Link>
      <Link
        href={unitHref("automation", rest)}
        className={cn(
          "rounded-sm px-3 py-1.5 text-sm font-medium",
          unit === "automation"
            ? "bg-gold text-navy"
            : "text-white/70 hover:text-white",
        )}
      >
        Otomasyon
      </Link>
    </div>
  );
}
