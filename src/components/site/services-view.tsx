import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import { SitePad, ZoomFrame } from "@/components/site/primitives";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ServicesView({ unit, data }: { unit: Unit; data: HomeData }) {
  return (
    <>
      <SitePad className="pt-16 pb-2 md:pt-24">
        <PageIndex kicker="Hizmetler" title="Ne teslim ediyoruz." unit={unit} />
      </SitePad>
      <div>
        {data.services.map((service) => (
          <article
            key={service.id}
            className="grid border-t border-white/[0.08] lg:grid-cols-12"
          >
            <div className="px-5 py-12 lg:col-span-7 md:px-10 lg:px-16 lg:py-16">
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
                {service.title}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/52">
                {service.description}
              </p>
              <ul className="mt-7 space-y-2.5">
                {service.items.map((item) => (
                  <li key={item.id} className="flex gap-3 text-[15px] text-white/78">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <ZoomFrame className="min-h-[240px] lg:col-span-5">
              <MediaImage
                id={service.imageId}
                alt={service.title}
                className="img-zoom absolute inset-0"
              />
            </ZoomFrame>
          </article>
        ))}
      </div>
      <ContactCta unit={unit} />
    </>
  );
}
