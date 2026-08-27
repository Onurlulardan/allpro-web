import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ReferencesView({ unit, data }: { unit: Unit; data: HomeData }) {
  return (
    <>
      <section className="px-5 pt-16 pb-4 md:px-10 md:pt-24">
        <PageIndex kicker="Referanslar" title="Çalıştığımız zemin." unit={unit} />
      </section>
      {data.references.length === 0 ? (
        <p className="border-t border-white/10 px-5 py-20 text-white/45 md:px-10">
          Bu hatta henüz referans yok.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {data.references.map((item) => (
            <div
              key={item.id}
              className="flex h-32 flex-col items-center justify-center bg-[#0b1016] px-3"
            >
              <MediaImage
                id={item.logoId}
                alt={item.title}
                className="logo-mute h-12 w-full object-contain"
              />
              <p className="mt-2 line-clamp-1 text-center text-[10px] tracking-wide text-white/40">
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
