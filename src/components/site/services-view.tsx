import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ServicesView({ unit, data }: { unit: Unit; data: HomeData }) {
  return (
    <>
      <section className="px-5 pt-16 pb-4 md:px-10 md:pt-24">
        <PageIndex kicker="Hizmetler" title="Ne teslim ediyoruz." unit={unit} />
      </section>
      <div>
        {data.services.map((service) => (
          <article
            key={service.id}
            className="grid border-t border-white/10 lg:grid-cols-12"
          >
            <div className="px-5 py-10 lg:col-span-7 md:px-10">
              <h2 className="text-2xl font-semibold md:text-4xl">
                {service.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2">
                {service.items.map((item) => (
                  <li key={item.id} className="text-sm text-white/80">
                    <span className="mr-2 text-gold">—</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[220px] lg:col-span-5">
              <MediaImage
                id={service.imageId}
                alt={service.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </article>
        ))}
      </div>
      <ContactCta unit={unit} />
    </>
  );
}
