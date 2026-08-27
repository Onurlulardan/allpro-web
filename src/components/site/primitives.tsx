import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] text-gold uppercase",
        className,
      )}
    >
      <span aria-hidden className="inline-block h-px w-7 bg-gold" />
      {children}
    </p>
  );
}

export function SitePad({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-5 md:px-10 lg:px-16 xl:px-20", className)}>{children}</div>
  );
}

export function BtnLink({
  href,
  children,
  variant = "gold",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "line";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(variant === "gold" ? "btn-gold" : "btn-line", className)}
    >
      {children}
    </Link>
  );
}

export function ZoomFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("group relative overflow-hidden", className)}>{children}</div>
  );
}

export function StatGrid({
  items,
}: {
  items: { value?: string | null; label: string; suffix?: string }[];
}) {
  return (
    <dl className="grid grid-cols-2 border-t border-white/[0.08] md:grid-cols-4">
      {items.map((stat) => (
        <div
          key={stat.label}
          className="border-white/[0.08] px-5 py-8 md:border-r md:px-10 md:py-10 md:last:border-r-0"
        >
          <dd className="font-heading text-3xl font-semibold tracking-tight text-white tabular-nums md:text-[2.5rem]">
            {stat.value}
            {stat.suffix}
          </dd>
          <dt className="mt-2 text-sm text-white/40">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}
