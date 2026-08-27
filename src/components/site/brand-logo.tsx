import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    // Logo yatay 957×261 — next/image width={44} onu eziyordu
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="ALLPRO Enerji"
      width={191}
      height={52}
      className={cn(
        "h-12 w-auto object-contain object-left mix-blend-screen md:h-[52px]",
        className,
      )}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
