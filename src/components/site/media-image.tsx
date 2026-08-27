import { cn } from "@/lib/utils";

type MediaImageProps = {
  id?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function MediaImage({ id, alt, className, priority }: MediaImageProps) {
  if (!id) {
    return (
      <div
        className={cn("bg-navy/10", className)}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    // SQLite base64 medya API'si — next/image boyut bilgisi yok
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/api/media/${id}`}
      alt={alt}
      className={className}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
