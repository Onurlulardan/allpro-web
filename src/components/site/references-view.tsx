import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import { SitePad } from "@/components/site/primitives";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ReferencesView({ unit, data }: { unit: Unit; data: HomeData }) {
  return (
    <>
      <SitePad className="pt-16 pb-2 md:pt-24">
        <PageIndex
          kicker="Referanslar"
          title="Çalıştığımız zemin."
          unit={unit}
        />
      </SitePad>
      {data.references.length === 0 ? (
        <p className="border-t border-white/[0.08] px-5 py-20 text-white/45 md:px-16">
          Bu birimde henüz referans yok.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {data.references.map((item) => (
            <div
              key={item.id}
              className="flex h-36 flex-col items-center justify-center bg-background px-4 transition-colors hover:bg-surface-hover"
            >
              <MediaImage
                id={item.logoId}
                alt={item.title}
                className="logo-mute h-12 w-full object-contain"
              />
              <p className="mt-3 line-clamp-1 text-center text-[11px] text-white/35">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      )}
      <ContactCta unit={unit} />
    </>
  );
}
